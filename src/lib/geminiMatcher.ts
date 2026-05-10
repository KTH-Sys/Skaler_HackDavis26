/**
 * Gemini-backed matcher. Single batched call ranks all candidate opportunities
 * for a given user and writes a one-line "why this fits you" reason for each.
 *
 * Same async signature as the stub in matcher.ts so the API route doesn't
 * care which is wired up. Social-proof is computed deterministically in code
 * (we already know who in the user's network volunteered where) — only score
 * + reason are LLM-generated.
 *
 * Results are cached per-user with a short TTL so swiping doesn't re-call
 * the model on every fetch. The cache survives across requests in the same
 * Node process; on Vercel that's per-instance, which is fine for a demo.
 */
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import type { OpportunityDoc } from "@/models/Opportunity";
import type { UserDoc } from "@/models/User";
import { rankOpportunities as rankWithStub, type RankedOpportunity } from "@/lib/matcher";
import { buildSocialProof } from "@/lib/socialProof";

const MODEL = "gemini-2.0-flash";
const CACHE_TTL_MS = 5 * 60 * 1000;
// Hard ceiling on a single Gemini call. If we exceed this we fall back to
// the stub matcher so the feed never hangs the page.
const GEMINI_TIMEOUT_MS = 18000;

type MatchInput = {
  user: UserDoc;
  opportunities: OpportunityDoc[];
  networkUsers: UserDoc[];
};

type LLMRanking = { id: string; score: number; reason: string };

const cache = new Map<string, { items: RankedOpportunity[]; expiresAt: number }>();

function getClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to .env.local — get one at https://aistudio.google.com/apikey"
    );
  }
  return new GoogleGenerativeAI(key);
}

export async function rankOpportunitiesWithGemini({
  user,
  opportunities,
  networkUsers,
}: MatchInput): Promise<RankedOpportunity[]> {
  const cacheKey = `${String(user._id)}:${opportunities.map((o) => String(o._id)).sort().join(",")}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.items;
  }

  let llmRankings: LLMRanking[] | null = null;
  try {
    llmRankings = await Promise.race([
      callGemini(user, opportunities),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Gemini timed out")), GEMINI_TIMEOUT_MS)
      ),
    ]);
  } catch (err) {
    // Don't fail the feed on Gemini hiccups (timeouts, empty responses,
    // rate limits). Fall through to the deterministic stub so the user
    // still sees a ranked list with reasons, just less prose-y ones.
    console.warn("Gemini matcher failed, falling back to stub:", err);
  }

  if (!llmRankings) {
    const stubItems = await rankWithStub({ user, opportunities, networkUsers });
    cache.set(cacheKey, { items: stubItems, expiresAt: Date.now() + CACHE_TTL_MS });
    return stubItems;
  }

  const byId = new Map(llmRankings.map((r) => [r.id, r]));

  // Compose the final feed: LLM gives score + reason, we build social proof
  // from network data. If the model omitted any opp (rare but possible), we
  // still include it with a neutral score so nothing disappears from the UI.
  const items: RankedOpportunity[] = opportunities.map((opp) => {
    const r = byId.get(String(opp._id));
    return {
      opportunity: opp,
      score: r?.score ?? 0,
      reason: r?.reason ?? "Try something new — outside your usual lanes.",
      socialProof: buildSocialProof(opp.volunteers ?? [], networkUsers),
    };
  });

  items.sort((a, b) => b.score - a.score);
  cache.set(cacheKey, { items, expiresAt: Date.now() + CACHE_TTL_MS });
  return items;
}

async function callGemini(
  user: UserDoc,
  opportunities: OpportunityDoc[]
): Promise<LLMRanking[]> {
  const client = getClient();
  const model = client.getGenerativeModel({
    model: MODEL,
    systemInstruction:
      "You are a friendly volunteer-matching assistant. You score how well each opportunity fits a user (0 = nothing in common, 100 = perfect match) and write a single short sentence explaining the match. Be specific: name the user's actual skills or interests when they overlap. Never use generic filler like 'great opportunity' or 'amazing experience'. Keep each reason to 14 words or fewer.",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: SchemaType.OBJECT,
        properties: {
          rankings: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                id: { type: SchemaType.STRING },
                score: { type: SchemaType.NUMBER },
                reason: { type: SchemaType.STRING },
              },
              required: ["id", "score", "reason"],
            },
          },
        },
        required: ["rankings"],
      },
    },
  });

  const userBlock = {
    name: user.name,
    bio: user.bio ?? "",
    skills: user.skills ?? [],
    interests: user.interests ?? [],
  };

  const oppBlock = opportunities.map((o) => ({
    id: String(o._id),
    role: o.role,
    org: o.orgName,
    description: o.description,
    skills_needed: o.skillsNeeded,
    interest_tags: o.interestTags,
  }));

  const prompt = [
    "Score and explain how well each opportunity fits this user. Include EVERY id from the input — do not omit any. Return JSON matching the schema.",
    "",
    `USER: ${JSON.stringify(userBlock)}`,
    "",
    `OPPORTUNITIES: ${JSON.stringify(oppBlock)}`,
  ].join("\n");

  const result = await model.generateContent(prompt);
  const text = (result.response.text() ?? "").trim();
  if (!text) throw new Error("Gemini returned empty response");
  let parsed: { rankings?: LLMRanking[] };
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`Gemini returned non-JSON (first 200 chars): ${text.slice(0, 200)}`);
  }
  if (!parsed?.rankings || !Array.isArray(parsed.rankings)) {
    throw new Error("Gemini returned no rankings");
  }
  return parsed.rankings;
}

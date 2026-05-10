/**
 * Deterministic matching layer used as a fallback when the LLM matcher is
 * unavailable (rate-limited, offline, etc.). Same async signature as
 * geminiMatcher.ts so the API route doesn't care which is wired up.
 *
 * Ranking is a simple weighted overlap:
 *   score = 25 * skillOverlap + 15 * interestOverlap + 10 * networkBoost
 *
 * Reasoning is templated from whichever signal is strongest.
 */
import type { OpportunityDoc } from "@/models/Opportunity";
import type { UserDoc } from "@/models/User";
import { buildSocialProof } from "@/lib/socialProof";

export type RankedOpportunity = {
  opportunity: OpportunityDoc;
  score: number;
  reason: string;
  socialProof: string | null;
};

type MatchInput = {
  user: UserDoc;
  opportunities: OpportunityDoc[];
  // Only the network members' user docs — used to render social proof.
  networkUsers: UserDoc[];
};

export async function rankOpportunities({
  user,
  opportunities,
  networkUsers,
}: MatchInput): Promise<RankedOpportunity[]> {
  const networkIds = new Set(networkUsers.map((u) => String(u._id)));

  const ranked = opportunities.map<RankedOpportunity>((opp) => {
    const skillMatches = intersect(user.skills, opp.skillsNeeded);
    const interestMatches = intersect(user.interests, opp.interestTags);
    const networkVolunteerCount = (opp.volunteers ?? [])
      .map((id) => String(id))
      .filter((id) => networkIds.has(id)).length;

    const score = Math.min(
      100,
      skillMatches.length * 25 + interestMatches.length * 15 + networkVolunteerCount * 10
    );

    return {
      opportunity: opp,
      score,
      reason: buildReason(opp, skillMatches, interestMatches),
      socialProof: buildSocialProof(opp.volunteers ?? [], networkUsers),
    };
  });

  ranked.sort((a, b) => b.score - a.score);
  return ranked;
}

function buildReason(opp: OpportunityDoc, skills: string[], interests: string[]): string {
  if (skills.length >= 2) {
    return `Plays to your ${skills[0]} and ${skills[1]} skills.`;
  }
  if (skills.length === 1) {
    return `Great fit for your ${skills[0]} skills.`;
  }
  if (interests.length >= 1) {
    return `Aligned with your interest in ${interests[0].toLowerCase()}.`;
  }
  return `A way to stretch outside your usual lanes — ${opp.interestTags[0]?.toLowerCase() ?? "something new"}.`;
}

function intersect(a: string[] | undefined, b: string[] | undefined): string[] {
  if (!a || !b) return [];
  const set = new Set(b.map((x) => x.toLowerCase()));
  return a.filter((x) => set.has(x.toLowerCase()));
}

import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

const MODEL = "gemini-flash-latest";

function getClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenerativeAI(key);
}

type ChatMessage = { role: "user" | "model"; text: string };

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { userId?: string; history?: ChatMessage[]; message?: string }
    | null;

  const userId = body?.userId;
  const message = (body?.message ?? "").trim();
  const history = Array.isArray(body?.history) ? body.history : [];

  if (!userId || !mongoose.isValidObjectId(userId)) {
    return NextResponse.json({ error: "Valid userId required" }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "message required" }, { status: 400 });
  }

  await connectDB();
  const user = await User.findById(userId).lean();
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const systemInstruction = [
    "You are an AI volunteer coach for a campus volunteering app called Skaler.",
    "You're warm, specific, and encouraging — never generic. Keep replies to 2-4 short sentences unless the user asks for detail.",
    "Use the user's actual skills and interests when giving advice. If they ask for opportunity recommendations, suggest realistic kinds of roles that fit their profile.",
    "If you don't know something, say so plainly — never invent specific events, dates, or shift times.",
    "",
    `USER PROFILE`,
    `Name: ${user.name}`,
    `Bio: ${user.bio ?? ""}`,
    `Skills: ${(user.skills ?? []).join(", ") || "(none yet)"}`,
    `Interests: ${(user.interests ?? []).join(", ") || "(none yet)"}`,
  ].join("\n");

  // Gemini requires chat history to start with a user turn — but the UI
  // shows the AI greeting first, so the client's history starts with one
  // or two model turns. Drop everything before the first user message.
  const firstUserIdx = history.findIndex((m) => m.role === "user");
  const trimmedHistory = firstUserIdx >= 0 ? history.slice(firstUserIdx) : [];

  try {
    const client = getClient();
    const model = client.getGenerativeModel({ model: MODEL, systemInstruction });
    const chat = model.startChat({
      history: trimmedHistory.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      })),
    });
    const result = await chat.sendMessage(message);
    const reply = result.response.text();
    return NextResponse.json({ reply });
  } catch (err) {
    // Gemini free tier rate-limits aggressively. Rather than 500-ing the
    // chat (which makes the demo look broken), return a templated reply
    // that at least personalises off the user's profile and tells them why
    // the AI is offline.
    console.error("/api/coach failed, returning fallback:", err);
    const errMsg = err instanceof Error ? err.message : "";
    const isRateLimit = /429|quota|rate.?limit/i.test(errMsg);
    const skills = (user.skills ?? []).slice(0, 3).join(", ");
    const interest = (user.interests ?? [])[0] ?? "your interest area";
    const reply = isRateLimit
      ? `My live brain is rate-limited right now (free-tier hiccup), so here's a quick offline thought: with your strengths in ${skills || "your listed skills"}, an opportunity in ${interest.toLowerCase()} is a strong starting point. Try the top match on your dashboard — I'll be back to riff in a minute.`
      : `I'm having trouble reaching the model right now. While I'm offline: based on your skills (${skills || "the ones in your profile"}), browse your top match on the dashboard — that's almost always the right place to start.`;
    return NextResponse.json({ reply, fallback: true });
  }
}

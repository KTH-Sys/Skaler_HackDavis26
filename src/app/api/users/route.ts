import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

export async function GET() {
  await connectDB();
  const users = await User.find({}, { name: 1, avatarUrl: 1, bio: 1, skills: 1, interests: 1 })
    .sort({ name: 1 })
    .lean();
  return NextResponse.json({ users });
}

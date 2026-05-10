import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Opportunity } from "@/models/Opportunity";
import { Save } from "@/models/Save";
import { rankOpportunitiesWithGemini } from "@/lib/geminiMatcher";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  if (!userId || !mongoose.isValidObjectId(userId)) {
    return NextResponse.json({ error: "Valid userId required" }, { status: 400 });
  }

  await connectDB();
  const user = await User.findById(userId);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const [opportunities, networkUsers, savedRecords] = await Promise.all([
    Opportunity.find({}),
    User.find({ _id: { $in: user.network ?? [] } }),
    // Saved IDs are queried fresh on every feed load (not via the LLM cache)
    // so the bookmark state stays accurate after a user toggles a save.
    Save.find({ userId, action: "save" }, { opportunityId: 1 }).lean(),
  ]);

  const savedIds = new Set(savedRecords.map((s) => String(s.opportunityId)));

  const ranked = await rankOpportunitiesWithGemini({ user, opportunities, networkUsers });

  return NextResponse.json({
    feed: ranked.map((r) => ({
      id: String(r.opportunity._id),
      orgName: r.opportunity.orgName,
      orgLogoUrl: r.opportunity.orgLogoUrl,
      role: r.opportunity.role,
      description: r.opportunity.description,
      imageUrl: r.opportunity.imageUrl,
      location: r.opportunity.location,
      timeCommitment: r.opportunity.timeCommitment,
      skillsNeeded: r.opportunity.skillsNeeded,
      interestTags: r.opportunity.interestTags,
      score: r.score,
      reason: r.reason,
      socialProof: r.socialProof,
      saved: savedIds.has(String(r.opportunity._id)),
    })),
  });
}

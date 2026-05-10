import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Opportunity } from "@/models/Opportunity";
import { Save } from "@/models/Save";

// Returns all opportunities plus a count of how many users have saved each.
// Backs the organizer dashboard, where ranking by save-volume is what matters
// (not per-user fit).
export async function GET() {
  await connectDB();

  const opps = await Opportunity.find({}).lean();
  const savesByOpp = await Save.aggregate<{ _id: string; count: number }>([
    { $match: { action: "save" } },
    { $group: { _id: "$opportunityId", count: { $sum: 1 } } },
  ]);
  const countById = new Map(savesByOpp.map((s) => [String(s._id), s.count]));

  return NextResponse.json({
    opportunities: opps.map((o) => ({
      id: String(o._id),
      orgName: o.orgName,
      orgLogoUrl: o.orgLogoUrl,
      role: o.role,
      description: o.description,
      imageUrl: o.imageUrl,
      location: o.location,
      timeCommitment: o.timeCommitment,
      skillsNeeded: o.skillsNeeded,
      interestTags: o.interestTags,
      saveCount: countById.get(String(o._id)) ?? 0,
      volunteerCount: (o.volunteers ?? []).length,
    })),
  });
}

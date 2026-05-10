import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Opportunity } from "@/models/Opportunity";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid opportunity id" }, { status: 400 });
  }
  await connectDB();
  const opp = await Opportunity.findById(id).lean();
  if (!opp) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    opportunity: {
      id: String(opp._id),
      orgName: opp.orgName,
      orgLogoUrl: opp.orgLogoUrl,
      role: opp.role,
      description: opp.description,
      imageUrl: opp.imageUrl,
      location: opp.location,
      timeCommitment: opp.timeCommitment,
      skillsNeeded: opp.skillsNeeded,
      interestTags: opp.interestTags,
      volunteerCount: (opp.volunteers ?? []).length,
    },
  });
}

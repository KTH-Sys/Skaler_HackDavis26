import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { Save } from "@/models/Save";
import { Opportunity } from "@/models/Opportunity";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  if (!userId || !mongoose.isValidObjectId(userId)) {
    return NextResponse.json({ error: "Valid userId required" }, { status: 400 });
  }

  await connectDB();
  const saves = await Save.find({ userId, action: "save" }).sort({ createdAt: -1 }).lean();
  const opps = await Opportunity.find({ _id: { $in: saves.map((s) => s.opportunityId) } }).lean();
  const oppById = new Map(opps.map((o) => [String(o._id), o]));

  const items = saves
    .map((s) => oppById.get(String(s.opportunityId)))
    .filter((o): o is NonNullable<typeof o> => Boolean(o))
    .map((o) => ({
      id: String(o._id),
      orgName: o.orgName,
      orgLogoUrl: o.orgLogoUrl,
      role: o.role,
      imageUrl: o.imageUrl,
      location: o.location,
      timeCommitment: o.timeCommitment,
    }));

  return NextResponse.json({ saves: items });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const userId = body?.userId;
  const opportunityId = body?.opportunityId;
  const action = body?.action;

  if (
    !userId ||
    !mongoose.isValidObjectId(userId) ||
    !opportunityId ||
    !mongoose.isValidObjectId(opportunityId) ||
    (action !== "save" && action !== "unsave")
  ) {
    return NextResponse.json(
      { error: "userId, opportunityId, and action ('save'|'unsave') required" },
      { status: 400 }
    );
  }

  await connectDB();

  if (action === "unsave") {
    await Save.deleteOne({ userId, opportunityId });
    return NextResponse.json({ ok: true, saved: false });
  }

  // action === "save". Upsert so re-saving an existing record is a no-op
  // instead of erroring on the unique (userId, opportunityId) index.
  await Save.findOneAndUpdate(
    { userId, opportunityId },
    { $set: { action: "save" } },
    { upsert: true }
  );
  return NextResponse.json({ ok: true, saved: true });
}

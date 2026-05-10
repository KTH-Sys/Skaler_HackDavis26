import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const OpportunitySchema = new Schema(
  {
    orgName: { type: String, required: true },
    orgLogoUrl: { type: String, required: true },
    role: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    location: { type: String, required: true },
    timeCommitment: { type: String, required: true },
    skillsNeeded: { type: [String], default: [] },
    interestTags: { type: [String], default: [] },
    // Users (by id) who've already volunteered here. Drives the
    // "Maya and 3 others from your network" social-proof line.
    volunteers: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export type OpportunityDoc = InferSchemaType<typeof OpportunitySchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Opportunity: Model<OpportunityDoc> =
  (mongoose.models.Opportunity as Model<OpportunityDoc>) ||
  mongoose.model<OpportunityDoc>("Opportunity", OpportunitySchema);

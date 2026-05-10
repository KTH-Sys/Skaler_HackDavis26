import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const SaveSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    opportunityId: {
      type: Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
      index: true,
    },
    action: { type: String, enum: ["save", "skip"], required: true },
  },
  { timestamps: true }
);

// One decision per (user, opportunity) pair. Re-swiping overwrites.
SaveSchema.index({ userId: 1, opportunityId: 1 }, { unique: true });

export type SaveDoc = InferSchemaType<typeof SaveSchema> & { _id: mongoose.Types.ObjectId };

export const Save: Model<SaveDoc> =
  (mongoose.models.Save as Model<SaveDoc>) ||
  mongoose.model<SaveDoc>("Save", SaveSchema);

import mongoose, { Document, Schema } from "mongoose";
import type { MealSlot } from "../../../../shared/enums/comman.js";

export interface IMealSkip extends Document {
  userId: mongoose.Types.ObjectId;
  subscriptionId: mongoose.Types.ObjectId;
  date: Date;
  slots: MealSlot[];
  reason: string;
  creditAmount: number;
  creditGiven: boolean;
  status: "requested" | "approved" | "rejected";
  createdAt: Date;
  updatedAt: Date;
}
export const mealSkipSchema = new Schema<IMealSkip>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      required: true,
      index: true,
    },
    date: { type: Date, required: true },
    slots: { type: [String], default: [] },
    reason: { type: String, default: "" },
    creditAmount: { type: Number, default: 0 },
    creditGiven: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["requested", "approved", "rejected"],
      default: "approved",
    },
  },
  { timestamps: true },
);
mealSkipSchema.index({ subscriptionId: 1, date: 1 }, { unique: true });

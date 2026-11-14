import mongoose, { Document, Schema } from "mongoose";
import { MealSlot } from "../../../../shared/enums/comman.js";

export interface IKitchenBatch extends Document {
  restaurantId: mongoose.Types.ObjectId;
  date: Date;
  slot: MealSlot;
  menuId: mongoose.Types.ObjectId;
  expectedCount: number;
  cookedCount: number;
  status: "planned" | "cooking" | "ready" | "served";
  startedAt?: Date | null;
  completedAt?: Date | null;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}
export const kitchenSchema = new Schema<IKitchenBatch>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    date: { type: Date, required: true, index: true },
    slot: { type: String, enum: Object.values(MealSlot), required: true },
    menuId: { type: Schema.Types.ObjectId, ref: "WeeklyMenu", required: true },
    expectedCount: { type: Number, default: 0 },
    cookedCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["planned", "cooking", "ready", "served"],
      default: "planned",
    },
    startedAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);
kitchenSchema.index({ restaurantId: 1, date: 1, slot: 1 }, { unique: true });

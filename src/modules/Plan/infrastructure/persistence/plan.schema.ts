import mongoose, { Document, Schema } from "mongoose";
export interface IPlan extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: "Basic" | "Standard" | "Premium";
  slug: string;
  mealsPerDay: number;
  mealSlots: string[];
  description: string;
  monthlyPrice: number;
  weeklyPrice: number;
  semesterPrice: number;
  features: string[];
  isPopular: boolean;
  isActive: boolean;
  maxPauseDays: number;
  createdAt: Date;
  updatedAt: Date;
}
export const planSchema = new Schema<IPlan>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      enum: ["Basic", "Standard", "Premium"],
    },
    slug: { type: String, required: true },
    mealsPerDay: { type: Number, required: true, min: 1, max: 4 },
    mealSlots: { type: [String], default: ["lunch", "dinner"] },
    description: { type: String, default: "" },
    monthlyPrice: { type: Number, required: true, min: 0 },
    weeklyPrice: { type: Number, default: 0 },
    semesterPrice: { type: Number, default: 0 },
    features: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    maxPauseDays: { type: Number, default: 10 },
  },
  { timestamps: true },
);
planSchema.index({ restaurantId: 1, slug: 1 }, { unique: true });

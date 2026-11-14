import mongoose, { Document, Schema } from "mongoose";
import { VegType } from "../../../../shared/enums/comman.js";
export interface IDish extends Document {
  restaurantId: mongoose.Types.ObjectId;
  categoryId: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  price: number;
  mrp: number;
  imageUrl: string;
  images: string[];
  vegType: VegType;
  isVeg: boolean;
  calories: number;
  protein: string;
  spiceLevel: "Mild" | "Medium" | "Spicy";
  prepTimeMinutes: number;
  serves: string;
  ingredients: string[];
  allergens: string[];
  isAvailable: boolean;
  isRecommended: boolean;
  sortOrder: number;
  ratingAvg: number;
  ratingCount: number;
  totalOrdered: number;
  createdAt: Date;
  updatedAt: Date;
}
export const dishSchema = new Schema<IDish>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, default: 0 },
    imageUrl: { type: String, default: "" },
    images: { type: [String], default: [] },
    vegType: {
      type: String,
      enum: Object.values(VegType),
      default: VegType.VEG,
    },
    isVeg: { type: Boolean, default: true },
    calories: { type: Number, default: 0 },
    protein: { type: String, default: "" },
    spiceLevel: {
      type: String,
      enum: ["Mild", "Medium", "Spicy"],
      default: "Mild",
    },
    prepTimeMinutes: { type: Number, default: 25 },
    serves: { type: String, default: "1 Person" },
    ingredients: { type: [String], default: [] },
    allergens: { type: [String], default: [] },
    isAvailable: { type: Boolean, default: true, index: true },
    isRecommended: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    totalOrdered: { type: Number, default: 0 },
  },
  { timestamps: true },
);
dishSchema.index({ restaurantId: 1, slug: 1 }, { unique: true });
dishSchema.index({ restaurantId: 1, isAvailable: 1 });
dishSchema.index({ name: "text", description: "text" });

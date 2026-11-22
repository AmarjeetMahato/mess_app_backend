import mongoose, { Document, Schema } from "mongoose";
import type { IDish } from "./dist.interface.js";
import { VegType } from "../../../../shared/enums/comman.js";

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
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    deletedAt: {
      type: Date,
      default: null,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true },
);
dishSchema.index({ restaurantId: 1, slug: 1 }, { unique: true });
dishSchema.index({ restaurantId: 1, isAvailable: 1 });
dishSchema.index({ name: "text", description: "text" });

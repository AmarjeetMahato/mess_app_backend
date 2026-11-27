import { Schema } from "mongoose";
import type { IMessPlan } from "./mess.interface.js";

export const messPlanSchema = new Schema<IMessPlan>(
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
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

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
// Unique plan slug within a restaurant
messPlanSchema.index({ restaurantId: 1, slug: 1 }, { unique: true });

// Get all plans belonging to a restaurant
messPlanSchema.index({ restaurantId: 1 });

// Get active, non-deleted plans for a restaurant
messPlanSchema.index({ restaurantId: 1, isActive: 1, isDeleted: 1 });

// Filter plans by popularity
messPlanSchema.index({ restaurantId: 1, isPopular: -1, isActive: 1 });

// Admin audit queries
messPlanSchema.index({ createdBy: 1, createdAt: -1 });
messPlanSchema.index({ updatedBy: 1, updatedAt: -1 });

// Soft-deleted plan queries
messPlanSchema.index({ isDeleted: 1, deletedAt: -1 });

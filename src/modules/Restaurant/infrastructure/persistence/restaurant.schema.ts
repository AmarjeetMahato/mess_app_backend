import { Schema } from "mongoose";
import type { IRestaurant } from "./restaurant.interface.js";

export const restaurantSchema = new Schema<IRestaurant>(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: { type: String, default: "" },

    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },

    zoneCodes: { type: [String], default: [] },

    isOpen: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },

    openingTime: { type: String, default: "07:00" },
    closingTime: { type: String, default: "22:00" },

    avgPrepMinutes: { type: Number, default: 30, min: 0 },
    deliveryFee: { type: Number, default: 0, min: 0 },
    minOrderValue: { type: Number, default: 0, min: 0 },

    ratingAvg: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },

    imageUrl: { type: String, default: "" },

    isDeleted: { type: Boolean, default: false, index: true },

    deletedAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false },
);

// ============ PRODUCTION INDEXES ============

// 1. Owner's restaurants list - most common query
// find({ ownerId, isDeleted: false })
restaurantSchema.index({ ownerId: 1, isDeleted: 1 });

// 2. Customer feed / Home page - THE most important query
// find({ isActive: true, isDeleted: false, isOpen: true, zoneCodes: "BISTUPUR" }).sort({ ratingAvg: -1 })
restaurantSchema.index({
  isActive: 1,
  isDeleted: 1,
  isOpen: 1,
  zoneCodes: 1,
  ratingAvg: -1,
});

// 3. Zone-based search
// find({ zoneCodes: "KADMA", isDeleted: false })
restaurantSchema.index({ zoneCodes: 1, isDeleted: 1 });

// 4. Search by name / description
restaurantSchema.index({ name: "text", description: "text" });

// 5. Top rated in a zone
// find({ zoneCodes: ..., isDeleted: false }).sort({ ratingAvg: -1, ratingCount: -1 })
restaurantSchema.index({ zoneCodes: 1, ratingAvg: -1, ratingCount: -1 });

// 6. Soft-deleted cleanup job
// find({ isDeleted: true, deletedAt: { $lt: ... } })
restaurantSchema.index({ isDeleted: 1, deletedAt: 1 });

// 7. Sorting by newest
restaurantSchema.index({ createdAt: -1 });

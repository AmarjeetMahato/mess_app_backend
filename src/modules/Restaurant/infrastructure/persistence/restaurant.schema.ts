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
  },
  { timestamps: true, versionKey: false },
);

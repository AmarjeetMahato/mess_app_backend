import { Schema } from "mongoose";
import type { IDeliveryZone } from "./delivery-zone.interface.js";

export const deliveryZoneSchema = new Schema<IDeliveryZone>(
  {
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      default: "India",
      trim: true,
    },

    postalCodes: {
      type: [String],
      required: true,
      default: [],
    },

    boundary: {
      type: {
        type: String,
        enum: ["Polygon"],
        required: true,
      },
      coordinates: {
        type: [[[Number]]],
        required: true,
      },
    },

    deliveryFee: {
      type: Number,
      required: true,
      min: 0,
    },

    freeDeliveryAbove: {
      type: Number,
      default: null,
      min: 0,
    },

    minimumOrderAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    estimatedDeliveryMinutes: {
      type: Number,
      required: true,
      min: 1,
    },

    priority: {
      type: Number,
      default: 0,
      min: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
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

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Unique zone code
deliveryZoneSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: {
      isDeleted: false,
    },
  },
);
// Geographical lookup
deliveryZoneSchema.index({
  boundary: "2dsphere",
});

// Postal code lookup
deliveryZoneSchema.index({
  postalCodes: 1,
  isActive: 1,
  deletedAt: 1,
});

// City-based administration
deliveryZoneSchema.index({
  city: 1,
  state: 1,
  country: 1,
  isActive: 1,
  isDeleted: 1,
});

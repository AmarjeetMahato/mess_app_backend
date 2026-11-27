import mongoose, { Schema } from "mongoose";
import type { IDeliveryPartner } from "./deliveryPatner.interface.js";

export const deliveryPartnerSchema = new Schema<IDeliveryPartner>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    vehicleType: { type: String, default: "Bike" },
    vehicleNumber: { type: String, default: "" },
    licenseNumber: { type: String, default: "" },
    isOnline: { type: Boolean, default: false, index: true },
    isAvailable: { type: Boolean, default: false },
    currentLat: Number,
    currentLng: Number,
    totalDeliveries: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
    verifiedBy: { type: Schema.Types.ObjectId, ref: "User" },
    verifiedAt: { type: Date },
    isSuspended: { type: Boolean, default: false, index: true },
    suspendedAt: Date,
    suspendedBy: { type: Schema.Types.ObjectId, ref: "User" },
    suspensionReason: { type: String, default: "" },
  },
  { timestamps: true },
);

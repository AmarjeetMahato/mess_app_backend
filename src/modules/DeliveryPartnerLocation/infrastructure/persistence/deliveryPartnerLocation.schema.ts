import mongoose, { Document, Schema } from "mongoose";

export interface IDeliveryPartnerLocation extends Document {
  partnerId: mongoose.Types.ObjectId; // ref DeliveryPartner
  userId: mongoose.Types.ObjectId; // ref User (partner's user)
  deliveryAssignmentId?: mongoose.Types.ObjectId | null;
  orderId?: mongoose.Types.ObjectId | null;
  location: { type: "Point"; coordinates: [number, number] }; // [lng, lat] — Mongo order!
  accuracy: number;
  speed: number;
  heading: number;
  battery: number;
  isOnline: boolean;
  recordedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const locationSchema = new Schema<IDeliveryPartnerLocation>(
  {
    partnerId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryPartner",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    deliveryAssignmentId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
      index: true,
    },
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      default: null,
      index: true,
    },
    location: {
      type: { type: String, enum: ["Point"], required: true, default: "Point" },
      coordinates: { type: [Number], required: true }, // [lng, lat]
    },
    accuracy: { type: Number, default: 0 },
    speed: { type: Number, default: 0 },
    heading: { type: Number, default: 0 },
    battery: { type: Number, default: 0 },
    isOnline: { type: Boolean, default: true },
    recordedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);
// CRITICAL for live location: 2dsphere index + TTL for history (keep only last 24h in history)
locationSchema.index({ location: "2dsphere" });
locationSchema.index({ partnerId: 1, recordedAt: -1 });
// Optional: auto-delete history older than 24h so DB doesn't explode. Latest position lives in DeliveryPartner.
// Uncomment if you want TTL: LocationSchema.index({ recordedAt: 1 }, { expireAfterSeconds: 86400 });

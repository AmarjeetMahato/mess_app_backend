import mongoose, { Document, Schema } from "mongoose";

// Latest position cache — ONE doc per partner, upserted every 3-5 sec. This is what customer polls / socket reads.
// Do NOT query history table for live map — query this.
export interface ILiveLocation extends Document {
  partnerId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  deliveryAssignmentId?: mongoose.Types.ObjectId | null;
  location: { type: "Point"; coordinates: [number, number] };
  accuracy: number;
  speed: number;
  heading: number;
  isOnline: boolean;
  updatedAt: Date;
  createdAt: Date;
}
export const liveLocationSchema = new Schema<ILiveLocation>(
  {
    partnerId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryPartner",
      required: true,
      unique: true,
      index: true,
    },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    deliveryAssignmentId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
    },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true },
    },
    accuracy: { type: Number, default: 0 },
    speed: { type: Number, default: 0 },
    heading: { type: Number, default: 0 },
    isOnline: { type: Boolean, default: true },
  },
  { timestamps: true },
);
liveLocationSchema.index({ location: "2dsphere" });

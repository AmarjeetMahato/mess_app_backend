import mongoose, { Document, Schema } from "mongoose";
export interface IDeliveryPartner extends Document {
  userId: mongoose.Types.ObjectId;
  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;
  isOnline: boolean;
  isAvailable: boolean;
  currentLat?: number;
  currentLng?: number;
  totalDeliveries: number;
  ratingAvg: number;
  ratingCount: number;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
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
  },
  { timestamps: true },
);

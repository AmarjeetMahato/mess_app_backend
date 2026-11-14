import mongoose, { Document, Schema } from "mongoose";
export interface IAddress extends Document {
  userId: mongoose.Types.ObjectId;
  label: "Hostel" | "Home" | "Office" | "Other";
  receiverName: string;
  receiverPhone: string;
  hostel: string;
  room: string;
  landmark: string;
  fullAddress: string;
  latitude?: number;
  longitude?: number;
  zoneCode: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const addressSchema = new Schema<IAddress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    label: {
      type: String,
      enum: ["Hostel", "Home", "Office", "Other"],
      default: "Hostel",
    },
    receiverName: { type: String, required: true, trim: true },
    receiverPhone: { type: String, required: true },
    hostel: { type: String, default: "" },
    room: { type: String, default: "" },
    landmark: { type: String, default: "" },
    fullAddress: { type: String, required: true },
    latitude: Number,
    longitude: Number,
    zoneCode: { type: String, default: "NC-01", index: true },
    isDefault: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
addressSchema.index({ userId: 1, isDefault: 1 });
addressSchema.index({ userId: 1, isActive: 1 });

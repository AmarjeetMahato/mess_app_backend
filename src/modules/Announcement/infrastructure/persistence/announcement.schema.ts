import mongoose, { Document, Schema } from "mongoose";
export interface IAnnouncement extends Document {
  restaurantId: mongoose.Types.ObjectId;
  title: string;
  message: string;
  imageUrl: string;
  type: "info" | "holiday" | "offer" | "menu_change" | "urgent";
  targetAudience: "all" | "subscribers" | "non_subscribers";
  validFrom: Date;
  validUntil: Date;
  isActive: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
export const announcementSchema = new Schema<IAnnouncement>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    type: {
      type: String,
      enum: ["info", "holiday", "offer", "menu_change", "urgent"],
      default: "info",
    },
    targetAudience: {
      type: String,
      enum: ["all", "subscribers", "non_subscribers"],
      default: "all",
    },
    validFrom: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

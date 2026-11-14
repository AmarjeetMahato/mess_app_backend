import mongoose, { Document, Schema } from "mongoose";
import { DeliveryStatus } from "../../../../shared/enums/comman.js";
export interface IDeliveryAssignment extends Document {
  orderId?: mongoose.Types.ObjectId | null;
  mealBookingId?: mongoose.Types.ObjectId | null;
  restaurantId: mongoose.Types.ObjectId;
  partnerId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  status: DeliveryStatus;
  otp: string;
  otpExpiresAt: Date;
  otpAttempts: number;
  isOtpVerified: boolean;
  assignedAt: Date;
  pickedUpAt?: Date | null;
  deliveredAt?: Date | null;
  deliveryProofUrl: string;
  failureReason: string;
  createdAt: Date;
  updatedAt: Date;
}
export const deliveryAssignmentSchema = new Schema<IDeliveryAssignment>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      default: null,
      index: true,
    },
    mealBookingId: {
      type: Schema.Types.ObjectId,
      ref: "MealBooking",
      default: null,
      index: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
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
    status: {
      type: String,
      enum: Object.values(DeliveryStatus),
      default: DeliveryStatus.ASSIGNED,
      index: true,
    },
    otp: { type: String, required: true, select: false },
    otpExpiresAt: { type: Date, required: true },
    otpAttempts: { type: Number, default: 0 },
    isOtpVerified: { type: Boolean, default: false },
    assignedAt: { type: Date, default: Date.now },
    pickedUpAt: { type: Date, default: null },
    deliveredAt: { type: Date, default: null },
    deliveryProofUrl: { type: String, default: "" },
    failureReason: { type: String, default: "" },
  },
  { timestamps: true },
);
deliveryAssignmentSchema.index({ partnerId: 1, status: 1 });
deliveryAssignmentSchema.index({ orderId: 1, status: 1 });

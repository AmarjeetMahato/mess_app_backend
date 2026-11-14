import mongoose, { Document, Schema } from "mongoose";
import {
  BillingCycle,
  SubscriptionStatus,
} from "../../../../shared/enums/comman.js";
export interface ISubscription extends Document {
  userId: mongoose.Types.ObjectId;
  restaurantId: mongoose.Types.ObjectId;
  planId: mongoose.Types.ObjectId;
  planNameSnapshot: string;
  billingCycle: BillingCycle;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  totalMeals: number;
  remainingMeals: number;
  usedMeals: number;
  skippedMeals: number;
  amountPaid: number;
  paymentId?: mongoose.Types.ObjectId | null;
  addressId: mongoose.Types.ObjectId;
  dietPreference: string;
  pausedFrom?: Date | null;
  pausedUntil?: Date | null;
  autoRenew: boolean;
  cancelledAt?: Date | null;
  cancelReason?: string;
  createdAt: Date;
  updatedAt: Date;
}
export const subscriptionSchema = new Schema<ISubscription>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    planId: { type: Schema.Types.ObjectId, ref: "Plan", required: true },
    planNameSnapshot: { type: String, required: true },
    billingCycle: {
      type: String,
      enum: Object.values(BillingCycle),
      default: BillingCycle.MONTHLY,
    },
    status: {
      type: String,
      enum: Object.values(SubscriptionStatus),
      default: SubscriptionStatus.PENDING,
      index: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true, index: true },
    totalMeals: { type: Number, default: 0 },
    remainingMeals: { type: Number, default: 0 },
    usedMeals: { type: Number, default: 0 },
    skippedMeals: { type: Number, default: 0 },
    amountPaid: { type: Number, required: true, min: 0 },
    paymentId: { type: Schema.Types.ObjectId, ref: "Payment" },
    addressId: { type: Schema.Types.ObjectId, ref: "Address", required: true },
    dietPreference: { type: String, default: "Standard Homestyle" },
    pausedFrom: { type: Date, default: null },
    pausedUntil: { type: Date, default: null },
    autoRenew: { type: Boolean, default: false },
    cancelledAt: { type: Date, default: null },
    cancelReason: { type: String, default: "" },
  },
  { timestamps: true },
);
subscriptionSchema.index({ userId: 1, status: 1 });
subscriptionSchema.index({ userId: 1, endDate: 1 });
subscriptionSchema.index({ status: 1, endDate: 1 });

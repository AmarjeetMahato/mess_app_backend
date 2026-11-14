import mongoose, { Document, Schema } from "mongoose";
import {
  MealBookingStatus,
  MealSlot,
} from "../../../../shared/enums/comman.js";
export interface IMealBooking extends Document {
  userId: mongoose.Types.ObjectId;
  subscriptionId: mongoose.Types.ObjectId;
  restaurantId: mongoose.Types.ObjectId;
  date: Date;
  slot: MealSlot;
  status: MealBookingStatus;
  menuId?: mongoose.Types.ObjectId | null;
  optedInAt: Date;
  servedAt?: Date | null;
  skippedAt?: Date | null;
  skipReason?: string;
  deliveryAssignmentId?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}
export const mealBookingSchema = new Schema<IMealBooking>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      required: true,
      index: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    date: { type: Date, required: true, index: true },
    slot: { type: String, enum: Object.values(MealSlot), required: true },
    status: {
      type: String,
      enum: Object.values(MealBookingStatus),
      default: MealBookingStatus.BOOKED,
      index: true,
    },
    menuId: { type: Schema.Types.ObjectId, ref: "WeeklyMenu" },
    optedInAt: { type: Date, default: Date.now },
    servedAt: { type: Date, default: null },
    skippedAt: { type: Date, default: null },
    skipReason: { type: String, default: "" },
    deliveryAssignmentId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
    },
  },
  { timestamps: true },
);
mealBookingSchema.index(
  { subscriptionId: 1, date: 1, slot: 1 },
  { unique: true },
);
mealBookingSchema.index({ restaurantId: 1, date: 1, slot: 1, status: 1 });

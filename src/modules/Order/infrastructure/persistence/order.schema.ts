import mongoose, { Document, Schema } from "mongoose";
import { OrderStatus, PaymentStatus } from "../../../../shared/enums/comman.js";

export interface IOrderItem {
  dishId?: mongoose.Types.ObjectId | null;
  extraItemId?: mongoose.Types.ObjectId | null;
  name: string;
  price: number;
  quantity: number;
  isVeg: boolean;
  imageUrl: string;
}
export interface IOrder extends Document {
  orderNumber: string;
  userId: mongoose.Types.ObjectId;
  restaurantId: mongoose.Types.ObjectId;
  subscriptionId?: mongoose.Types.ObjectId | null;
  addressId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  couponCode: string;
  couponId?: mongoose.Types.ObjectId | null;
  walletUsed: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentId?: mongoose.Types.ObjectId | null;
  orderType: "regular" | "extra" | "subscription_meal" | "scheduled";
  mealSlot: string;
  mealBookingId?: mongoose.Types.ObjectId | null;
  deliverWithMeal: boolean;
  notes: string;
  estimatedMinutes: number;
  cancelledAt?: Date | null;
  cancelReason?: string;
  deliveredAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
const Item = new Schema<IOrderItem>(
  {
    dishId: { type: Schema.Types.ObjectId, ref: "Dish" },
    extraItemId: { type: Schema.Types.ObjectId, ref: "ExtraItem" },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    isVeg: { type: Boolean, default: true },
    imageUrl: { type: String, default: "" },
  },
  { _id: false },
);
export const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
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
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      default: null,
    },
    addressId: { type: Schema.Types.ObjectId, ref: "Address", required: true },
    items: { type: [Item], required: true },
    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    couponId: { type: Schema.Types.ObjectId, ref: "Coupon", default: null },
    walletUsed: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.CONFIRMED,
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PaymentStatus),
      default: PaymentStatus.PENDING,
      index: true,
    },
    paymentId: { type: Schema.Types.ObjectId, ref: "Payment", default: null },
    orderType: {
      type: String,
      enum: ["regular", "extra", "subscription_meal", "scheduled"],
      default: "regular",
    },
    mealSlot: { type: String, default: "Instant" },
    mealBookingId: {
      type: Schema.Types.ObjectId,
      ref: "MealBooking",
      default: null,
    },
    deliverWithMeal: { type: Boolean, default: false },
    notes: { type: String, default: "" },
    estimatedMinutes: { type: Number, default: 35 },
    cancelledAt: { type: Date, default: null },
    cancelReason: { type: String, default: "" },
    deliveredAt: { type: Date, default: null },
  },
  { timestamps: true },
);
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ restaurantId: 1, status: 1, createdAt: -1 });

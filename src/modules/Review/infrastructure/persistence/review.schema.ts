import mongoose, { Document, Schema } from "mongoose";
export interface IReview extends Document {
  userId: mongoose.Types.ObjectId;
  dishId?: mongoose.Types.ObjectId | null;
  restaurantId: mongoose.Types.ObjectId;
  orderId?: mongoose.Types.ObjectId | null;
  deliveryAssignmentId?: mongoose.Types.ObjectId | null;
  rating: number;
  comment: string;
  images: string[];
  isVisible: boolean;
  adminReply: string;
  targetType: "dish" | "restaurant" | "delivery";
  createdAt: Date;
  updatedAt: Date;
}
export const reviewSchema = new Schema<IReview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    dishId: {
      type: Schema.Types.ObjectId,
      ref: "Dish",
      default: null,
      index: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    orderId: { type: Schema.Types.ObjectId, ref: "Order", default: null },
    deliveryAssignmentId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: "", maxlength: 1000 },
    images: { type: [String], default: [] },
    isVisible: { type: Boolean, default: true },
    adminReply: { type: String, default: "" },
    targetType: {
      type: String,
      enum: ["dish", "restaurant", "delivery"],
      default: "dish",
    },
  },
  { timestamps: true },
);
reviewSchema.index({ dishId: 1, createdAt: -1 });
reviewSchema.index({ userId: 1, orderId: 1 }, { unique: true, sparse: true });

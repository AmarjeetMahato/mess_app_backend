import mongoose, { Document, Schema } from "mongoose";
export interface ICartItem {
  dishId?: mongoose.Types.ObjectId | null;
  extraItemId?: mongoose.Types.ObjectId | null;
  nameSnapshot: string;
  priceSnapshot: number;
  quantity: number;
  isVeg: boolean;
}
export interface ICart extends Document {
  userId: mongoose.Types.ObjectId;
  restaurantId: mongoose.Types.ObjectId;
  items: ICartItem[];
  couponCode: string;
  createdAt: Date;
  updatedAt: Date;
}
const Item = new Schema<ICartItem>(
  {
    dishId: { type: Schema.Types.ObjectId, ref: "Dish" },
    extraItemId: { type: Schema.Types.ObjectId, ref: "ExtraItem" },
    nameSnapshot: { type: String, required: true },
    priceSnapshot: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    isVeg: { type: Boolean, default: true },
  },
  { _id: false },
);
export const cartSchema = new Schema<ICart>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    items: { type: [Item], default: [] },
    couponCode: { type: String, default: "" },
  },
  { timestamps: true },
);

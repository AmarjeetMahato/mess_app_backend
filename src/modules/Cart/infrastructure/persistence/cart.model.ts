import mongoose, { Model } from "mongoose";
import { cartSchema, type ICart } from "./cart.schema.js";

export const CartModel: Model<ICart> =
  mongoose.models["Cart"] ?? mongoose.model<ICart>("Cart", cartSchema);

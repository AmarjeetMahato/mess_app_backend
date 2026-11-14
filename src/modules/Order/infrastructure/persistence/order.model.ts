import mongoose, { Model } from "mongoose";
import { orderSchema, type IOrder } from "./order.schema.js";

export const Order: Model<IOrder> =
  mongoose.models["Order"] ?? mongoose.model<IOrder>("Order", orderSchema);

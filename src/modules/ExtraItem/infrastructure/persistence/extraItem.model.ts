import mongoose, { Model } from "mongoose";
import { extraItemSchema, type IExtraItem } from "./extraItem.schema.js";

export const ExtraItem: Model<IExtraItem> =
  mongoose.models["Dish"] ??
  mongoose.model<IExtraItem>("ExtraItem", extraItemSchema);

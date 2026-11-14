import mongoose, { Model } from "mongoose";
import { dishSchema, type IDish } from "./dish.schema.js";

export const Dish: Model<IDish> =
  mongoose.models["Dish"] ?? mongoose.model<IDish>("Dish", dishSchema);

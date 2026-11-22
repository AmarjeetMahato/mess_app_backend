import mongoose, { Model } from "mongoose";
import { dishSchema } from "./dish.schema.js";
import type { IDish } from "./dist.interface.js";

export const DishModel: Model<IDish> =
  mongoose.models["Dish"] ?? mongoose.model<IDish>("Dish", dishSchema);

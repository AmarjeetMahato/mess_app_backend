import mongoose from "mongoose";
import { mealSkipSchema, type IMealSkip } from "./mealSkip.schema.js";

export const MealSkip =
  mongoose.models["MealSkip"] ??
  mongoose.model<IMealSkip>("MealSkip", mealSkipSchema);

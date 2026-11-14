import mongoose, { Model } from "mongoose";
import { weeklyMenuSchema, type IWeeklyMenu } from "./weeklyMenu.schema.js";

export const WeeklyMenu: Model<IWeeklyMenu> =
  mongoose.models["WeeklyMenu"] ??
  mongoose.model<IWeeklyMenu>("WeeklyMenu", weeklyMenuSchema);

import mongoose, { Model } from "mongoose";
import { categorySchema, type ICategory } from "./category.schema.js";

export const CategoryModel: Model<ICategory> =
  mongoose.models["Cart"] ??
  mongoose.model<ICategory>("Category", categorySchema);

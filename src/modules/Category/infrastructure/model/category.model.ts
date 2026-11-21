import mongoose, { Model } from "mongoose";
import type { ICategory } from "./category.interface.js";
import { categorySchema } from "./category.schema.js";

export const CategoryModel: Model<ICategory> =
  mongoose.models["Category"] ??
  mongoose.model<ICategory>("Category", categorySchema);

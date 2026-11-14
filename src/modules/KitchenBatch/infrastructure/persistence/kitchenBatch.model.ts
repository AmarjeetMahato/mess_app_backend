import mongoose, { Model } from "mongoose";
import { kitchenSchema, type IKitchenBatch } from "./kitchenBatch.schema.js";

export const KitchenBatch: Model<IKitchenBatch> =
  mongoose.models["KitchenBatch"] ??
  mongoose.model<IKitchenBatch>("KitchenBatch", kitchenSchema);

import mongoose, { Model } from "mongoose";
import type { IExtraItem } from "./extraItem.interface.js";
import { extraItemSchema } from "./extraItem.schema.js";

export const ExtraItem: Model<IExtraItem> =
  mongoose.models["ExtraItem"] ??
  mongoose.model<IExtraItem>("ExtraItem", extraItemSchema);

import mongoose, { Model } from "mongoose";
import { inventorySchema, type IInventory } from "./inventory.schema.js";

export const Inventory: Model<IInventory> =
  mongoose.models["Inventory"] ??
  mongoose.model<IInventory>("Inventory", inventorySchema);

import mongoose, { Document, Schema } from "mongoose";
export interface IInventory extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: string;
  unit: "kg" | "litre" | "pcs" | "packet";
  quantity: number;
  lowStockThreshold: number;
  costPerUnit: number;
  supplier: string;
  lastRestockedAt?: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const inventorySchema = new Schema<IInventory>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    unit: {
      type: String,
      enum: ["kg", "litre", "pcs", "packet"],
      default: "kg",
    },
    quantity: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 5 },
    costPerUnit: { type: Number, default: 0 },
    supplier: { type: String, default: "" },
    lastRestockedAt: { type: Date, default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
inventorySchema.index({ restaurantId: 1, name: 1 }, { unique: true });

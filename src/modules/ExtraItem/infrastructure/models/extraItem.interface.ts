import type mongoose from "mongoose";
import type { Document, Types } from "mongoose";

export interface IExtraItem extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  isActive: boolean;
  stock: number;
  // Audit fields
  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId | null;
  deletedBy: Types.ObjectId | null;
  deletedAt: Date | null;
  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

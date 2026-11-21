import type { Document } from "mongoose";
import type mongoose from "mongoose";

export interface ICategory extends Document {
  restaurantId: mongoose.Types.ObjectId;

  name: string;
  slug: string;
  description: string;
  imageUrl: string;

  sortOrder: number;
  isActive: boolean;

  // Soft delete
  isDeleted: boolean;
  deletedAt: Date | null;
  deletedBy: mongoose.Types.ObjectId | null;

  // Audit metadata
  createdBy: mongoose.Types.ObjectId;
  updatedBy: mongoose.Types.ObjectId | null;

  createdAt: Date;
  updatedAt: Date;
}

import mongoose, { Document, Schema, Types } from "mongoose";
import { VegType } from "../../../../shared/enums/comman.js";

export interface IDish {
  _id?: Types.ObjectId;

  restaurantId: Types.ObjectId;
  categoryId: Types.ObjectId;

  name: string;
  slug: string;
  description: string;

  price: number;
  mrp: number;

  imageUrl: string;
  images: string[];

  vegType: VegType;
  isVeg: boolean;

  calories: number;
  protein: string;
  spiceLevel: "Mild" | "Medium" | "Spicy";

  prepTimeMinutes: number;
  serves: string;

  ingredients: string[];
  allergens: string[];

  isAvailable: boolean;
  isRecommended: boolean;
  sortOrder: number;

  ratingAvg: number;
  ratingCount: number;
  totalOrdered: number;

  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId | null;
  deletedBy: Types.ObjectId | null;

  deletedAt: Date | null;
  isDeleted: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

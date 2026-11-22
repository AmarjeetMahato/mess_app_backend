import type { VegType } from "../../../../shared/enums/comman.js";

export type SpiceLevel = "Mild" | "Medium" | "Spicy";

export interface DishEntityProps {
  id: string;

  restaurantId: string;
  categoryId: string;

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
  spiceLevel: SpiceLevel;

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

  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;

  deletedAt: Date | null;
  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

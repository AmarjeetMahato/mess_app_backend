import type { Document } from "mongoose";
import type mongoose from "mongoose";

export interface IMessPlan extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: "Basic" | "Standard" | "Premium";
  slug: string;
  mealsPerDay: number;
  mealSlots: string[];
  description: string;
  monthlyPrice: number;
  weeklyPrice: number;
  semesterPrice: number;
  features: string[];
  isPopular: boolean;
  isActive: boolean;
  maxPauseDays: number;
  // Audit fields
  createdBy: mongoose.Types.ObjectId;
  updatedBy: mongoose.Types.ObjectId | null;
  deletedBy: mongoose.Types.ObjectId | null;
  deletedAt: Date | null;
  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

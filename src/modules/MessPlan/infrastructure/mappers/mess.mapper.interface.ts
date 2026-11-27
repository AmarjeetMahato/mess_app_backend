// --------------------------------------------------
// PERSISTENCE TYPE
// --------------------------------------------------

import type { Types } from "mongoose";
import type { MessPlanName } from "../../domain/entities/mess.entity.interface.js";

export type MessPlanPersistence = {
  restaurantId: Types.ObjectId;
  name: MessPlanName;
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

  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId | null;
  deletedBy: Types.ObjectId | null;
  deletedAt: Date | null;
  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
};

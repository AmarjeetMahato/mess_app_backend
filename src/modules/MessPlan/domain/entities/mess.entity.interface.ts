export type MessPlanName = "Basic" | "Standard" | "Premium";

export type MealSlot = "breakfast" | "lunch" | "snacks" | "dinner";

export interface MessPlanProps {
  id: string;
  restaurantId: string;

  name: MessPlanName;
  slug: string;

  mealsPerDay: number;
  mealSlots: MealSlot[];
  description: string;

  monthlyPrice: number;
  weeklyPrice: number;
  semesterPrice: number;

  features: string[];
  isPopular: boolean;
  isActive: boolean;
  maxPauseDays: number;

  // Audit fields
  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;
  deletedAt: Date | null;
  isDeleted: boolean;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

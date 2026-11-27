import { z } from "zod";

// --------------------------------------------------
// ENUMS
// --------------------------------------------------

export const messPlanNameSchema = z.enum(["Basic", "Standard", "Premium"], {
  message: "Plan name must be Basic, Standard, or Premium.",
});

export const mealSlotSchema = z.enum(
  ["breakfast", "lunch", "snacks", "dinner"],
  {
    message: "Meal slot must be breakfast, lunch, snacks, or dinner.",
  },
);

// --------------------------------------------------
// CREATE MESS PLAN
// --------------------------------------------------

export const createMessPlanSchema = z
  .object({
    name: messPlanNameSchema,

    slug: z
      .string({
        error: "Plan slug is required.",
      })
      .trim()
      .min(1, "Plan slug cannot be empty.")
      .max(100, "Plan slug cannot exceed 100 characters.")
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Plan slug must contain lowercase letters, numbers, and hyphens only.",
      ),

    mealsPerDay: z
      .number({
        error: "Meals per day must be a number.",
      })
      .int("Meals per day must be a whole number.")
      .min(1, "At least one meal per day is required.")
      .max(4, "Meals per day cannot exceed 4."),

    mealSlots: z
      .array(mealSlotSchema, {
        error: "Meal slots must be an array.",
      })
      .min(1, "At least one meal slot is required.")
      .max(4, "You cannot add more than 4 meal slots.")
      .refine(
        (slots) => new Set(slots).size === slots.length,
        "Duplicate meal slots are not allowed.",
      )
      .default(["lunch", "dinner"]),

    description: z
      .string()
      .trim()
      .max(1000, "Description cannot exceed 1000 characters.")
      .default(""),

    monthlyPrice: z
      .number({
        error: "Monthly price must be a number.",
      })
      .min(0, "Monthly price cannot be negative."),

    weeklyPrice: z
      .number({
        error: "Weekly price must be a number.",
      })
      .min(0, "Weekly price cannot be negative.")
      .default(0),

    semesterPrice: z
      .number({
        error: "Semester price must be a number.",
      })
      .min(0, "Semester price cannot be negative.")
      .default(0),

    features: z
      .array(
        z
          .string()
          .trim()
          .min(1, "Feature cannot be empty.")
          .max(200, "Feature cannot exceed 200 characters."),
      )
      .default([]),

    isPopular: z.boolean().default(false),

    isActive: z.boolean().default(true),

    maxPauseDays: z
      .number({
        error: "Maximum pause days must be a number.",
      })
      .int("Maximum pause days must be a whole number.")
      .min(0, "Maximum pause days cannot be negative.")
      .max(365, "Maximum pause days cannot exceed 365.")
      .default(10),
  })
  .strict();

// --------------------------------------------------
// INFERRED TYPES
// --------------------------------------------------

export type CreateMessPlanDTO = z.infer<typeof createMessPlanSchema>;

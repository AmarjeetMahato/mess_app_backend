import { z } from "zod";
import { VegType } from "../../../../../shared/enums/comman.js";
import {
  objectIdSchema,
  dishNameSchema,
  descriptionSchema,
  priceSchema,
  mrpSchema,
  imageUrlSchema,
  imagesSchema,
  vegTypeSchema,
  spiceLevelSchema,
  ingredientsSchema,
  allergensSchema,
} from "./common.js";

// ============================================
// CREATE DISH DTO
// ============================================

export const createDishSchema = z
  .object({
    categoryId: objectIdSchema,
    name: dishNameSchema,
    description: descriptionSchema.default(""),
    price: priceSchema,
    mrp: mrpSchema.default(0),
    imageUrl: imageUrlSchema.default(""),
    images: imagesSchema.default([]),
    vegType: vegTypeSchema.default(VegType.VEG),

    slug: z
      .string({
        error: "Slug must be a valid string",
      })
      .min(1, "Slug is required")
      .max(150, "Slug cannot exceed 150 characters"),

    calories: z
      .number()
      .int()
      .min(0, { message: "Calories cannot be negative" })
      .default(0),

    protein: z
      .string()
      .trim()
      .max(50, { message: "Protein value cannot exceed 50 characters" })
      .default(""),

    spiceLevel: spiceLevelSchema.default("Mild"),

    prepTimeMinutes: z
      .number()
      .int()
      .min(1, { message: "Preparation time must be at least 1 minute" })
      .max(600, { message: "Preparation time cannot exceed 600 minutes" })
      .default(25),

    serves: z
      .string()
      .trim()
      .min(1, { message: "Serving information is required" })
      .max(50, { message: "Serving information cannot exceed 50 characters" })
      .default("1 Person"),

    ingredients: ingredientsSchema.default([]),

    allergens: allergensSchema.default([]),

    isAvailable: z.boolean().default(true),

    isRecommended: z.boolean().default(false),

    sortOrder: z
      .number()
      .int()
      .min(0, { message: "Sort order cannot be negative" })
      .default(0),
  })
  .refine((data) => data.mrp === 0 || data.mrp >= data.price, {
    message: "MRP must be greater than or equal to selling price",
    path: ["mrp"],
  });

export type CreateDishDTO = z.infer<typeof createDishSchema>;

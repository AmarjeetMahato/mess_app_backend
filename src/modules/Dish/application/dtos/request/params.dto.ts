import z from "zod";
import { objectIdSchema } from "./common.js";

// ============================================
// DISH PARAMS DTO
// ============================================

export const dishParamsSchema = z.object({
  restaurantId: objectIdSchema,

  dishId: objectIdSchema,
});

export type DishParamsDTO = z.infer<typeof dishParamsSchema>;

// ============================================
// CATEGORY DISH PARAMS DTO
// ============================================

export const categoryDishParamsSchema = z.object({
  restaurantId: objectIdSchema,

  categoryId: objectIdSchema,
});

export type CategoryDishParamsDTO = z.infer<typeof categoryDishParamsSchema>;

// ============================================
// DISH SLUG PARAMS DTO
// ============================================

export const dishSlugParamsSchema = z.object({
  restaurantId: objectIdSchema,

  slug: z.string().trim().min(1, { message: "Dish slug is required" }),
});

export type DishSlugParamsDTO = z.infer<typeof dishSlugParamsSchema>;

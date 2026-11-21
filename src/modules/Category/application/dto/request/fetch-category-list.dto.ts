import type { ParamsDictionary } from "express-serve-static-core";

// --------------------------------------------------
// FETCH CATEGORY LIST WITH FILTERS
// --------------------------------------------------

import z from "zod";
import { objectIdSchema } from "./base.js";

export const categoryQuerySchema = z.object({
  page: z.coerce
    .number()
    .int("Page must be an integer")
    .min(1, "Page must be at least 1")
    .default(1),

  limit: z.coerce
    .number()
    .int("Limit must be an integer")
    .min(1, "Limit must be at least 1")
    .max(100, "Limit cannot exceed 100")
    .default(10),

  search: z
    .string()
    .trim()
    .max(100, "Search cannot exceed 100 characters")
    .optional(),

  isActive: z
    .enum(["true", "false"], {
      message: "isActive must be true or false",
    })
    .optional(),

  sortBy: z
    .enum(["name", "sortOrder", "createdAt"], {
      message: "Invalid sort field",
    })
    .default("sortOrder"),

  sortOrder: z
    .enum(["asc", "desc"], {
      message: "Sort order must be asc or desc",
    })
    .default("asc"),
});

// --------------------------------------------------
// FETCH CATEGORY BY ID
// --------------------------------------------------

export const categoryParamsSchema = z.object({
  categoryId: objectIdSchema,
});

// --------------------------------------------------
// FETCH CATEGORIES BY RESTAURANT
// --------------------------------------------------

export const restaurantCategoryParamsSchema = z.object({
  restaurantId: objectIdSchema,
  categoryId: objectIdSchema,
});

export type CategoryQueryDTO = z.infer<typeof categoryQuerySchema>;

export type CategoryParamsDTO = z.infer<typeof categoryParamsSchema>;

export type RestaurantCategoryParamsDTO = z.infer<
  typeof restaurantCategoryParamsSchema
>;

// ==========================================
// PARAMETER TYPES
// ==========================================

export type RestaurantParams = ParamsDictionary & {
  restaurantId: RestaurantCategoryParamsDTO["restaurantId"];
};

export type CategoryParams = ParamsDictionary & CategoryParamsDTO;

export type RestaurantCategoryParams = ParamsDictionary &
  RestaurantCategoryParamsDTO;

export type RestaurantSlugParams = ParamsDictionary & {
  restaurantId: RestaurantCategoryParamsDTO["restaurantId"];
  slug: string;
};

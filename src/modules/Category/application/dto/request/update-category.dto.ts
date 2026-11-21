import z from "zod";
import {
  categoryNameSchema,
  categorySlugSchema,
  categoryDescriptionSchema,
  categoryImageSchema,
  objectIdSchema,
} from "./base.js";

export const updateCategorySchema = z
  .object({
    name: categoryNameSchema.optional(),

    slug: categorySlugSchema.optional(),

    description: categoryDescriptionSchema.optional(),

    imageUrl: categoryImageSchema.optional(),

    sortOrder: z
      .number()
      .int("Sort order must be an integer")
      .min(0, "Sort order cannot be negative")
      .optional(),

    isActive: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update the category",
  });

export const restaurantSlugParamsSchema = z.object({
  restaurantId: objectIdSchema,
  slug: z
    .string()
    .trim()
    .min(1, "Category slug is required")
    .max(150, "Category slug cannot exceed 150 characters"),
});

// --------------------------------------------------
// INFERRED TYPES
// --------------------------------------------------
export const updateCategoryStatusSchema = z.object({
  isActive: z.boolean({
    message: "isActive must be a boolean",
  }),
});

export type RestaurantSlugParamsDTO = z.infer<
  typeof restaurantSlugParamsSchema
>;

export type UpdateCategoryStatusDTO = z.infer<
  typeof updateCategoryStatusSchema
>;

export type UpdateCategoryDTO = z.infer<typeof updateCategorySchema>;

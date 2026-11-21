// --------------------------------------------------
// CREATE CATEGORY
// --------------------------------------------------

import z from "zod";
import {
  objectIdSchema,
  categoryNameSchema,
  categorySlugSchema,
  categoryDescriptionSchema,
  categoryImageSchema,
} from "./base.js";

export const createCategorySchema = z.object({
  restaurantId: objectIdSchema,

  name: categoryNameSchema,

  slug: categorySlugSchema,

  description: categoryDescriptionSchema.default(""),

  imageUrl: categoryImageSchema.default(""),

  sortOrder: z
    .number()
    .int("Sort order must be an integer")
    .min(0, "Sort order cannot be negative")
    .default(0),

  isActive: z.boolean().default(true),
});

export type CreateCategoryDTO = z.infer<typeof createCategorySchema>;

import z from "zod";
import { objectIdSchema, vegTypeSchema } from "./common.js";

// ============================================
// QUERY DTO
// ============================================

const booleanQuerySchema = z
  .enum(["true", "false"])
  .transform((value) => value === "true");

export const dishQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(1, { message: "Page must be at least 1" })
      .default(1),

    limit: z.coerce
      .number()
      .int()
      .min(1, { message: "Limit must be at least 1" })
      .max(100, { message: "Limit cannot exceed 100" })
      .default(10),

    search: z
      .string()
      .trim()
      .max(100, { message: "Search cannot exceed 100 characters" })
      .optional(),

    categoryId: objectIdSchema.optional(),

    vegType: vegTypeSchema.optional(),

    isAvailable: booleanQuerySchema.optional(),

    isRecommended: booleanQuerySchema.optional(),

    minPrice: z.coerce
      .number()
      .min(0, { message: "Minimum price cannot be negative" })
      .optional(),

    maxPrice: z.coerce
      .number()
      .min(0, { message: "Maximum price cannot be negative" })
      .optional(),

    sortBy: z
      .enum(["name", "price", "createdAt", "sortOrder", "ratingAvg"])
      .default("sortOrder"),

    sortOrder: z.enum(["asc", "desc"]).default("asc"),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.maxPrice >= data.minPrice,
    {
      message: "Maximum price must be greater than or equal to minimum price",
      path: ["maxPrice"],
    },
  );

export type DishQueryDTO = z.infer<typeof dishQuerySchema>;

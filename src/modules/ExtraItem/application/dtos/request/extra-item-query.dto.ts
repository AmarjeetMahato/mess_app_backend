import z from "zod";
import { extraItemCategorySchema } from "../base/common.js";

// -----------------------------------------
// QUERY DTO
// -----------------------------------------

export const extraItemQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),
    category: extraItemCategorySchema.optional(),

    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),

    isActive: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    isDeleted: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    sortBy: z
      .enum(["name", "price", "category", "createdAt", "updatedAt"])
      .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.minPrice <= data.maxPrice,
    {
      message: "Minimum price cannot be greater than maximum price",
      path: ["minPrice"],
    },
  );

export type ExtraItemQueryDTO = z.infer<typeof extraItemQuerySchema>;

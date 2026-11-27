import z from "zod";
import { messPlanNameSchema } from "./mess-plan-create.dto.js";

// --------------------------------------------------
// QUERY DTO
// --------------------------------------------------

export const messPlanQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int("Page must be a whole number.")
      .min(1, "Page must be at least 1.")
      .default(1),

    limit: z.coerce
      .number()
      .int("Limit must be a whole number.")
      .min(1, "Limit must be at least 1.")
      .max(100, "Limit cannot exceed 100.")
      .default(10),

    search: z
      .string()
      .trim()
      .max(100, "Search cannot exceed 100 characters.")
      .optional(),

    name: messPlanNameSchema.optional(),

    isActive: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    isPopular: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    isDeleted: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .default(false),

    sortBy: z
      .enum(["createdAt", "updatedAt", "monthlyPrice", "name"])
      .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  })
  .strict();

export type MessPlanQueryDTO = z.infer<typeof messPlanQuerySchema>;

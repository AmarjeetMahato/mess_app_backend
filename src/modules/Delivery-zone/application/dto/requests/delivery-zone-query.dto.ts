/* =========================================================
   DELIVERY ZONE QUERY
========================================================= */

import z from "zod";
import { postalCodeSchema, queryBooleanSchema } from "../base/common.js";

export const deliveryZoneQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(1, {
        message: "Page must be at least 1.",
      })
      .default(1),

    limit: z.coerce
      .number()
      .int()
      .min(1, {
        message: "Limit must be at least 1.",
      })
      .max(100, {
        message: "Limit cannot exceed 100.",
      })
      .default(10),

    search: z
      .string()
      .trim()
      .min(1, {
        message: "Search cannot be empty.",
      })
      .max(100, {
        message: "Search cannot exceed 100 characters.",
      })
      .optional(),

    city: z.string().trim().min(1).max(100).optional(),

    state: z.string().trim().min(1).max(100).optional(),

    country: z.string().trim().min(1).max(100).optional(),

    postalCode: postalCodeSchema.optional(),

    isActive: queryBooleanSchema.optional(),

    isDeleted: queryBooleanSchema.optional(),

    sortBy: z
      .enum(["createdAt", "updatedAt", "name", "code", "priority"])
      .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  })
  .strict();

export type DeliveryZoneQueryDTO = z.infer<typeof deliveryZoneQuerySchema>;

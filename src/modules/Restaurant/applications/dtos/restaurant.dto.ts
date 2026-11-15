import { z } from "zod";

// COMMON VALIDATIONS
export const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Time must be in HH:mm format");

export const slugSchema = z
  .string()
  .trim()
  .min(3, "Slug must contain at least 3 characters")
  .max(100, "Slug cannot exceed 100 characters")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug can contain lowercase letters, numbers and hyphens",
  );

export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Invalid phone number")
  .max(20, "Phone number is too long");

// RESTAURANT ID PARAMS
export const restaurantParamsSchema = z
  .object({
    restaurantId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid restaurant ID"),
  })
  .strict();

// GET ALL RESTAURANTS / FILTER QUERY
export const restaurantQuerySchema = z
  .object({
    page: z.coerce.number().int().positive().default(1),

    limit: z.coerce.number().int().positive().max(100).default(10),

    search: z.string().trim().optional(),

    zoneCode: z.string().trim().optional(),

    isOpen: z.enum(["true", "false"]).optional(),

    isActive: z.enum(["true", "false"]).optional(),
  })
  .strict();

export type RestaurantParamsDTO = z.infer<typeof restaurantParamsSchema>;

export type RestaurantQueryDTO = z.infer<typeof restaurantQuerySchema>;

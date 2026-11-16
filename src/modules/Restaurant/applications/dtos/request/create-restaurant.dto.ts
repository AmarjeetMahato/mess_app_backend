import { z } from "zod";
import { slugSchema, phoneSchema, timeSchema } from "../restaurant.dto.js";

// CREATE RESTAURANT
export const createRestaurantSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Restaurant name must contain at least 2 characters")
      .max(100),

    slug: slugSchema,

    description: z.string().trim().max(1000).default(""),

    phone: phoneSchema,

    address: z
      .string()
      .trim()
      .min(5, "Address must contain at least 5 characters")
      .max(300),

    zoneCodes: z.array(z.string().trim().min(1).max(30)).default([]),

    isOpen: z.boolean().default(true),

    isActive: z.boolean().default(true),

    openingTime: timeSchema.default("07:00"),

    closingTime: timeSchema.default("22:00"),

    avgPrepMinutes: z.number().int().min(0).max(1440).default(30),

    deliveryFee: z.number().min(0).default(0),

    minOrderValue: z.number().min(0).default(0),

    imageUrl: z.string().trim().url().or(z.literal("")).default(""),
  })
  .strict();

// INFERRED TYPES
export type CreateRestaurantDTO = z.infer<typeof createRestaurantSchema>;

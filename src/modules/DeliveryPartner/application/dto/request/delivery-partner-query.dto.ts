import { z } from "zod";

export const availableDeliveryPartnersQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    currentLat: z.coerce
      .number()
      .min(-90, "Latitude cannot be less than -90.")
      .max(90, "Latitude cannot be greater than 90.")
      .optional(),

    currentLng: z.coerce
      .number()
      .min(-180, "Longitude cannot be less than -180.")
      .max(180, "Longitude cannot be greater than 180.")
      .optional(),

    maxDistance: z.coerce
      .number()
      .positive("Maximum distance must be greater than zero.")
      .max(100, "Maximum distance cannot exceed 100 km.")
      .default(10),
  })
  .refine(
    (data) =>
      (data.currentLat === undefined && data.currentLng === undefined) ||
      (data.currentLat !== undefined && data.currentLng !== undefined),
    {
      message: "Latitude and longitude must be provided together.",
      path: ["currentLat"],
    },
  );

const queryBooleanSchema = z
  .enum(["true", "false"], {
    message: "Value must be true or false.",
  })
  .transform((value) => value === "true");

export const deliveryPartnerQuerySchema = z.object({
  page: z.coerce
    .number()
    .int("Page must be an integer.")
    .min(1, "Page must be at least 1.")
    .default(1),

  limit: z.coerce
    .number()
    .int("Limit must be an integer.")
    .min(1, "Limit must be at least 1.")
    .max(100, "Limit cannot exceed 100.")
    .default(10),

  search: z
    .string()
    .trim()
    .max(100, "Search cannot exceed 100 characters.")
    .optional(),

  vehicleType: z.enum(["Bike", "Scooter", "Bicycle", "Other"]).optional(),

  isOnline: queryBooleanSchema.optional(),

  isAvailable: queryBooleanSchema.optional(),

  isVerified: queryBooleanSchema.optional(),

  isSuspended: queryBooleanSchema.optional(),

  sortBy: z
    .enum(["createdAt", "updatedAt", "totalDeliveries", "ratingAvg"])
    .default("createdAt"),

  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type AvailableDeliveryPartnersQueryDTO = z.infer<
  typeof availableDeliveryPartnersQuerySchema
>;

export type DeliveryPartnerQueryDTO = z.infer<
  typeof deliveryPartnerQuerySchema
>;

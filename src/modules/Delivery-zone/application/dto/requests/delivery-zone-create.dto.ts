import { z } from "zod";
import { deliveryZoneCodeSchema, postalCodeSchema } from "../base/common.js";
import { deliveryZoneBoundarySchema } from "./delivery-zone-geo.dto.js";

/* =========================================================
   CREATE DELIVERY ZONE
========================================================= */

export const createDeliveryZoneSchema = z
  .object({
    code: deliveryZoneCodeSchema,

    name: z
      .string()
      .trim()
      .min(2, {
        message: "Zone name must contain at least 2 characters.",
      })
      .max(100, {
        message: "Zone name cannot exceed 100 characters.",
      }),

    description: z
      .string()
      .trim()
      .max(500, {
        message: "Description cannot exceed 500 characters.",
      })
      .default(""),

    city: z
      .string()
      .trim()
      .min(2, {
        message: "City name must contain at least 2 characters.",
      })
      .max(100, {
        message: "City name cannot exceed 100 characters.",
      }),

    state: z
      .string()
      .trim()
      .min(2, {
        message: "State name must contain at least 2 characters.",
      })
      .max(100, {
        message: "State name cannot exceed 100 characters.",
      }),

    country: z
      .string()
      .trim()
      .min(2, {
        message: "Country name must contain at least 2 characters.",
      })
      .max(100, {
        message: "Country name cannot exceed 100 characters.",
      })
      .default("India"),

    postalCodes: z
      .array(postalCodeSchema)
      .max(1000, {
        message: "A delivery zone cannot contain more than 1000 postal codes.",
      })
      .default([])
      .superRefine((codes, ctx) => {
        if (new Set(codes).size !== codes.length) {
          ctx.addIssue({
            code: "custom",
            message: "Duplicate postal codes are not allowed.",
          });
        }
      }),

    boundary: deliveryZoneBoundarySchema,

    deliveryFee: z
      .number({
        message: "Delivery fee must be a number.",
      })
      .finite()
      .min(0, {
        message: "Delivery fee cannot be negative.",
      }),

    freeDeliveryAbove: z
      .number({
        message: "Free delivery threshold must be a number.",
      })
      .finite()
      .min(0, {
        message: "Free delivery threshold cannot be negative.",
      })
      .nullable()
      .default(null),

    minimumOrderAmount: z
      .number({
        message: "Minimum order amount must be a number.",
      })
      .finite()
      .min(0, {
        message: "Minimum order amount cannot be negative.",
      })
      .default(0),

    estimatedDeliveryMinutes: z
      .number({
        message: "Estimated delivery time must be a number.",
      })
      .int({
        message: "Estimated delivery time must be a whole number.",
      })
      .min(1, {
        message: "Estimated delivery time must be at least 1 minute.",
      })
      .max(1440, {
        message: "Estimated delivery time cannot exceed 1440 minutes.",
      }),

    priority: z
      .number({
        message: "Priority must be a number.",
      })
      .int({
        message: "Priority must be a whole number.",
      })
      .min(0, {
        message: "Priority cannot be negative.",
      })
      .default(0),
  })
  .strict();

/* =========================================================
   DELIVERY ZONE LOOKUP
========================================================= */

// Customer can search using either postal code
// or geographical coordinates.

export const deliveryZoneLookupSchema = z.union([
  z
    .object({
      postalCode: postalCodeSchema,
    })
    .strict(),

  z
    .object({
      latitude: z
        .number({
          message: "Latitude must be a number.",
        })
        .finite()
        .min(-90)
        .max(90),

      longitude: z
        .number({
          message: "Longitude must be a number.",
        })
        .finite()
        .min(-180)
        .max(180),
    })
    .strict(),
]);

/* =========================================================
   DELIVERY ZONE STATUS
========================================================= */

export const deliveryZoneStatusSchema = z
  .object({
    isActive: z.boolean({
      message: "Active status must be true or false.",
    }),
  })
  .strict();

/* =========================================================
   REQUEST DTO TYPES
========================================================= */

export type CreateDeliveryZoneDTO = z.infer<typeof createDeliveryZoneSchema>;

export type DeliveryZoneLookupDTO = z.infer<typeof deliveryZoneLookupSchema>;

export type DeliveryZoneStatusDTO = z.infer<typeof deliveryZoneStatusSchema>;

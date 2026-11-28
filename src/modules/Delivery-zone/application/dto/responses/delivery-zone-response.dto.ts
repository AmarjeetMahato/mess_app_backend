/* =========================================================
   RESPONSE DTO SCHEMAS
========================================================= */

import z from "zod";
import { objectIdSchema } from "../base/common.js";
import { deliveryZoneBoundarySchema } from "../requests/delivery-zone-geo.dto.js";
import { deliveryZoneAdminResponseSchema } from "./delivery-zone-admin-response.dto.js";

// Common customer-facing response
export const deliveryZoneResponseSchema = z.object({
  id: objectIdSchema,

  code: z.string(),
  name: z.string(),
  description: z.string(),

  city: z.string(),
  state: z.string(),
  country: z.string(),

  postalCodes: z.array(z.string()),

  boundary: deliveryZoneBoundarySchema,

  deliveryFee: z.number(),
  freeDeliveryAbove: z.number().nullable(),

  minimumOrderAmount: z.number(),
  estimatedDeliveryMinutes: z.number(),

  isActive: z.boolean(),

  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

// Customer delivery availability response
export const deliveryZoneAvailabilityResponseSchema = z.object({
  isServiceable: z.boolean(),

  zone: deliveryZoneResponseSchema.nullable(),
});

export const deliveryZoneListResponseSchema = z.object({
  items: z.array(deliveryZoneAdminResponseSchema),

  pagination: z.object({
    currentPage: z.number().int().min(1),
    limit: z.number().int().min(1),
    totalItems: z.number().int().min(0),
    totalPages: z.number().int().min(0),
    hasNextPage: z.boolean(),
    hasPreviousPage: z.boolean(),
  }),
});

/* =========================================================
   RESPONSE DTO TYPES
========================================================= */

export type DeliveryZoneResponseDTO = z.infer<
  typeof deliveryZoneResponseSchema
>;

export type DeliveryZoneListResponseDTO = z.infer<
  typeof deliveryZoneListResponseSchema
>;

export type DeliveryZoneAvailabilityResponseDTO = z.infer<
  typeof deliveryZoneAvailabilityResponseSchema
>;

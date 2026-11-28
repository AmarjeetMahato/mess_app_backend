import z from "zod";
import { deliveryZoneAdminResponseSchema } from "./delivery-zone-admin-response.dto.js";

// Pagination response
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

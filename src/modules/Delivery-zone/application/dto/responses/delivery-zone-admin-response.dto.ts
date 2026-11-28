import z from "zod";
import { objectIdSchema } from "../base/common.js";
import { deliveryZoneResponseSchema } from "./delivery-zone-response.dto.js";

// Admin response with complete audit information
export const deliveryZoneAdminResponseSchema =
  deliveryZoneResponseSchema.extend({
    priority: z.number(),

    createdBy: objectIdSchema,

    updatedBy: objectIdSchema.nullable(),

    deletedBy: objectIdSchema.nullable(),

    deletedAt: z.iso.datetime().nullable(),

    isDeleted: z.boolean(),
  });

export type DeliveryZoneAdminResponseDTO = z.infer<
  typeof deliveryZoneAdminResponseSchema
>;

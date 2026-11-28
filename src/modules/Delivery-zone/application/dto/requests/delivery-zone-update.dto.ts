/* =========================================================
   UPDATE DELIVERY ZONE
========================================================= */

import type z from "zod";
import { createDeliveryZoneSchema } from "./delivery-zone-create.dto.js";

export const updateDeliveryZoneSchema = createDeliveryZoneSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update.",
  });

export type UpdateDeliveryZoneDTO = z.infer<typeof updateDeliveryZoneSchema>;

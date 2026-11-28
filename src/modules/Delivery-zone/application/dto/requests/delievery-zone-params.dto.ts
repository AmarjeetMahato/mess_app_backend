/* =========================================================
   DELIVERY ZONE PARAMS
========================================================= */

import z from "zod";
import { objectIdSchema } from "../base/common.js";

export const deliveryZoneParamsSchema = z
  .object({
    deliveryZoneId: objectIdSchema,
  })
  .strict();

export type DeliveryZoneParamsDTO = z.infer<typeof deliveryZoneParamsSchema>;

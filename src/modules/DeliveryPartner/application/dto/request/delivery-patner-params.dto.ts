import { z } from "zod";
import { objectIdSchema } from "../base/common.dto.js";

export const deliveryPartnerParamsSchema = z.object({
  deliveryPartnerId: objectIdSchema,
});

export type DeliveryPartnerParamsDTO = z.infer<
  typeof deliveryPartnerParamsSchema
>;

export const deliveryPartnerUserParamsSchema = z.object({
  userId: objectIdSchema,
});

export type DeliveryPartnerUserParamsDTO = z.infer<
  typeof deliveryPartnerUserParamsSchema
>;

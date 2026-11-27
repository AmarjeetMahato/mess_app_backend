import { z } from "zod";

export const updateDeliveryPartnerOnlineStatusSchema = z.object({
  isOnline: z.boolean({
    message: "Online status must be a boolean value.",
  }),
});

export const updateDeliveryPartnerAvailabilitySchema = z.object({
  isAvailable: z.boolean({
    message: "Availability status must be a boolean value.",
  }),
});

export type UpdateDeliveryPartnerAvailabilityDTO = z.infer<
  typeof updateDeliveryPartnerAvailabilitySchema
>;

export type UpdateDeliveryPartnerOnlineStatusDTO = z.infer<
  typeof updateDeliveryPartnerOnlineStatusSchema
>;

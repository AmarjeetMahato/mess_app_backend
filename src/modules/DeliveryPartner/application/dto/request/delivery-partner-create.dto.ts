import { z } from "zod";
import { objectIdSchema, vehicleTypeSchema } from "../base/common.dto.js";

export const createDeliveryPartnerSchema = z.object({
  userId: objectIdSchema,

  vehicleType: vehicleTypeSchema,

  vehicleNumber: z
    .string()
    .trim()
    .min(4, "Vehicle number must contain at least 4 characters.")
    .max(20, "Vehicle number cannot exceed 20 characters."),

  licenseNumber: z
    .string()
    .trim()
    .min(5, "License number must contain at least 5 characters.")
    .max(30, "License number cannot exceed 30 characters."),
});

export const suspendDeliveryPartnerSchema = z.object({
  suspensionReason: z
    .string()
    .trim()
    .min(10, "Suspension reason must contain at least 10 characters.")
    .max(500, "Suspension reason cannot exceed 500 characters."),
});

export const reactivateDeliveryPartnerSchema = z.object({
  isSuspended: z.literal(false, {
    message: "Suspension status must be false.",
  }),
});

export type ReactivateDeliveryPartnerDTO = z.infer<
  typeof reactivateDeliveryPartnerSchema
>;

export type SuspendDeliveryPartnerDTO = z.infer<
  typeof suspendDeliveryPartnerSchema
>;

export type CreateDeliveryPartnerDTO = z.infer<
  typeof createDeliveryPartnerSchema
>;

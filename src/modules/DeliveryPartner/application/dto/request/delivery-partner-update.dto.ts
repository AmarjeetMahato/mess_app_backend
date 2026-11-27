import { z } from "zod";
import { vehicleTypeSchema } from "../base/common.dto.js";

export const updateDeliveryPartnerSchema = z
  .object({
    vehicleType: vehicleTypeSchema.optional(),

    vehicleNumber: z
      .string()
      .trim()
      .min(4, "Vehicle number must contain at least 4 characters.")
      .max(20, "Vehicle number cannot exceed 20 characters.")
      .optional(),

    licenseNumber: z
      .string()
      .trim()
      .min(5, "License number must contain at least 5 characters.")
      .max(30, "License number cannot exceed 30 characters.")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message:
      "At least one field is required to update delivery partner details.",
  });

export type UpdateDeliveryPartnerDTO = z.infer<
  typeof updateDeliveryPartnerSchema
>;

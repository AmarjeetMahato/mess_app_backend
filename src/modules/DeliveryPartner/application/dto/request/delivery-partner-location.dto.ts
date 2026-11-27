import { z } from "zod";

export const updateDeliveryPartnerLocationSchema = z.object({
  currentLat: z
    .number({
      message: "Latitude must be a valid number.",
    })
    .min(-90, "Latitude cannot be less than -90.")
    .max(90, "Latitude cannot be greater than 90."),

  currentLng: z
    .number({
      message: "Longitude must be a valid number.",
    })
    .min(-180, "Longitude cannot be less than -180.")
    .max(180, "Longitude cannot be greater than 180."),
});

export type UpdateDeliveryPartnerLocationDTO = z.infer<
  typeof updateDeliveryPartnerLocationSchema
>;

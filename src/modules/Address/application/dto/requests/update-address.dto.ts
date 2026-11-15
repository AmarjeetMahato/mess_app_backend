import z from "zod";
import { addressBaseSchema } from "./create-address.dto.js";

// Update address DTO
export const updateAddressSchema = addressBaseSchema
  .omit({ label: true })
  .partial()
  .extend({
    label: z.enum(["Hostel", "Home", "Office", "Other"]).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

export type UpdateAddressDTO = z.infer<typeof updateAddressSchema>;

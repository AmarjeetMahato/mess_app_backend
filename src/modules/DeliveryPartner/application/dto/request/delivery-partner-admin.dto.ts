import { z } from "zod";

export const verifyDeliveryPartnerSchema = z.object({
  isVerified: z.literal(true, {
    message: "Verification status must be true.",
  }),
});

export const rejectDeliveryPartnerSchema = z.object({
  rejectionReason: z
    .string()
    .trim()
    .min(10, "Rejection reason must contain at least 10 characters.")
    .max(500, "Rejection reason cannot exceed 500 characters."),
});

export type RejectDeliveryPartnerDTO = z.infer<
  typeof rejectDeliveryPartnerSchema
>;

export type VerifyDeliveryPartnerDTO = z.infer<
  typeof verifyDeliveryPartnerSchema
>;

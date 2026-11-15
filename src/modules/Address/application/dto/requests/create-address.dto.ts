import { z } from "zod";

// Common address validation
export const addressBaseSchema = z.object({
  label: z.enum(["Hostel", "Home", "Office", "Other"]).default("Hostel"),

  receiverName: z
    .string()
    .trim()
    .min(2, "Receiver name must be at least 2 characters")
    .max(100),

  receiverPhone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,14}$/, "Invalid phone number"),

  addressLine1: z.string().trim().min(5, "Address line 1 is required").max(200),

  addressLine2: z.string().trim().max(200).optional().default(""),

  hostel: z.string().trim().max(100).optional().default(""),

  room: z.string().trim().max(50).optional().default(""),

  landmark: z.string().trim().max(200).optional().default(""),

  city: z.string().trim().min(2, "City is required").max(100),

  state: z.string().trim().min(2, "State is required").max(100),

  postalCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit PIN code"),

  country: z.string().trim().default("India"),

  latitude: z.number().min(-90).max(90).optional(),

  longitude: z.number().min(-180).max(180).optional(),

  isDefault: z.boolean().optional().default(false),
});

// Create address DTO
export const createAddressSchema = addressBaseSchema.strict();

// DTO Types
export type CreateAddressDTO = z.infer<typeof createAddressSchema>;

import { z } from "zod";

export const addressParamsSchema = z
  .object({
    addressId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid address ID"),
  })
  .strict();

export const addressQuerySchema = z
  .object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    search: z.string().optional(),
    userId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/)
      .optional(),
    zoneCode: z.string().optional(),
    city: z.string().optional(),
    isActive: z.enum(["true", "false"]).optional(),
    isDefault: z.enum(["true", "false"]).optional(),
  })
  .strict();

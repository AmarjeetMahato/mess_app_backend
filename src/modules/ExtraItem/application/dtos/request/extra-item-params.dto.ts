// -----------------------------------------
// STATUS DTO
// -----------------------------------------

import z from "zod";
import { objectIdSchema } from "../base/common.js";

export const extraItemStatusSchema = z.object({
  isActive: z.boolean({
    error: "isActive must be a boolean",
  }),
});

export type ExtraItemStatusDTO = z.infer<typeof extraItemStatusSchema>;

// -----------------------------------------
// PARAMS DTO
// -----------------------------------------

export const extraItemParamsSchema = z.object({
  extraItemId: objectIdSchema,
});

// -----------------------------------------
// RESTAURANT PARAMS DTO
// -----------------------------------------

export type ExtraItemParamsDTO = z.infer<typeof extraItemParamsSchema>;

export const restaurantExtraItemParamsSchema = z.object({
  restaurantId: objectIdSchema,
});

export type RestaurantExtraItemParamsDTO = z.infer<
  typeof restaurantExtraItemParamsSchema
>;

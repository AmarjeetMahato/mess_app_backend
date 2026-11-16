import z from "zod";
import { createRestaurantSchema } from "./request/create-restaurant.dto.js";

// UPDATE RESTAURANT
export const updateRestaurantSchema = createRestaurantSchema
  .omit({
    isOpen: true,
    isActive: true,
  })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

// UPDATE RESTAURANT OPEN/CLOSED STATUS
export const updateRestaurantOpenStatusSchema = z
  .object({
    isOpen: z.boolean(),
  })
  .strict();

// UPDATE RESTAURANT ACTIVE STATUS (ADMIN)
export const updateRestaurantActiveStatusSchema = z
  .object({
    isActive: z.boolean(),
  })
  .strict();

export type UpdateRestaurantDTO = z.infer<typeof updateRestaurantSchema>;

export type UpdateRestaurantOpenStatusDTO = z.infer<
  typeof updateRestaurantOpenStatusSchema
>;

export type UpdateRestaurantActiveStatusDTO = z.infer<
  typeof updateRestaurantActiveStatusSchema
>;

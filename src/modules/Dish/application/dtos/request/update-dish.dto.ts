import z from "zod";
import { createDishSchema } from "./create-dish.dto.js";

// ============================================
// UPDATE DISH DTO
// ============================================

export const updateDishSchema = createDishSchema
  .omit({
    isAvailable: true,
    isRecommended: true,
    sortOrder: true,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  })
  .refine(
    (data) =>
      data.price === undefined ||
      data.mrp === undefined ||
      data.mrp === 0 ||
      data.mrp >= data.price,
    {
      message: "MRP must be greater than or equal to selling price",
      path: ["mrp"],
    },
  );

export type UpdateDishDTO = z.infer<typeof updateDishSchema>;

// ============================================
// UPDATE AVAILABILITY DTO
// ============================================

export const updateDishAvailabilitySchema = z.object({
  isAvailable: z.boolean({
    error: "Availability status must be a boolean",
  }),
});

export type UpdateDishAvailabilityDTO = z.infer<
  typeof updateDishAvailabilitySchema
>;

// ============================================
// UPDATE RECOMMENDATION DTO
// ============================================

export const updateDishRecommendationSchema = z.object({
  isRecommended: z.boolean({
    error: "Recommendation status must be a boolean",
  }),
});

export type UpdateDishRecommendationDTO = z.infer<
  typeof updateDishRecommendationSchema
>;

// ============================================
// UPDATE SORT ORDER DTO
// ============================================

export const updateDishSortOrderSchema = z.object({
  sortOrder: z
    .number()
    .int()
    .min(0, { message: "Sort order cannot be negative" }),
});

export type UpdateDishEntityData = UpdateDishDTO & {
  slug: string;
};

export type UpdateDishSortOrderDTO = z.infer<typeof updateDishSortOrderSchema>;

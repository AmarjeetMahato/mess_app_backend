// ============================================
// COMMON DISH RESPONSE
// ============================================

import z from "zod";
import { spiceLevelSchema, vegTypeSchema } from "../request/common.js";

const dishResponseFields = {
  id: z.string(),

  restaurantId: z.string(),

  categoryId: z.string(),

  name: z.string(),

  slug: z.string(),

  description: z.string(),

  price: z.number(),

  mrp: z.number(),

  imageUrl: z.string(),

  images: z.array(z.string()),

  vegType: vegTypeSchema,

  isVeg: z.boolean(),

  calories: z.number(),

  protein: z.string(),

  spiceLevel: spiceLevelSchema,

  prepTimeMinutes: z.number(),

  serves: z.string(),

  ingredients: z.array(z.string()),

  allergens: z.array(z.string()),

  isAvailable: z.boolean(),

  isRecommended: z.boolean(),

  sortOrder: z.number(),

  ratingAvg: z.number(),

  ratingCount: z.number(),

  totalOrdered: z.number(),

  createdAt: z.date(),

  updatedAt: z.date(),
};

// ============================================
// CUSTOMER DISH RESPONSE DTO
// ============================================

export const customerDishResponseSchema = z.object({
  ...dishResponseFields,
});

export type CustomerDishResponseDTO = z.infer<
  typeof customerDishResponseSchema
>;

// ============================================
// ADMIN DISH RESPONSE DTO
// ============================================

export const adminDishResponseSchema = z.object({
  ...dishResponseFields,

  createdBy: z.string(),

  updatedBy: z.string().nullable(),

  deletedBy: z.string().nullable(),

  deletedAt: z.date().nullable(),

  isDeleted: z.boolean(),
});

export type AdminDishResponseDTO = z.infer<typeof adminDishResponseSchema>;

// ============================================
// PAGINATED CUSTOMER DISH RESPONSE
// ============================================

export const customerDishListResponseSchema = z.object({
  items: z.array(customerDishResponseSchema),

  total: z.number(),

  page: z.number(),

  limit: z.number(),

  totalPages: z.number(),
});

export type CustomerDishListResponseDTO = z.infer<
  typeof customerDishListResponseSchema
>;

// ============================================
// PAGINATED ADMIN DISH RESPONSE
// ============================================

export const adminDishListResponseSchema = z.object({
  items: z.array(adminDishResponseSchema),

  total: z.number(),

  page: z.number(),

  limit: z.number(),

  totalPages: z.number(),
});

export type AdminDishListResponseDTO = z.infer<
  typeof adminDishListResponseSchema
>;

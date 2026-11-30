import { z } from "zod";
import { Types } from "mongoose";
import {
  extraItemNameSchema,
  extraItemPriceSchema,
  extraItemCategorySchema,
  objectIdSchema,
} from "../base/common.js";

// -----------------------------------------
// CREATE EXTRA ITEM DTO
// -----------------------------------------

// Stock value validation
export const extraItemStockValueSchema = z
  .number()
  .int("Stock must be an integer")
  .min(-1, "Stock cannot be less than -1");

// Quantity validation
export const extraItemQuantitySchema = z.object({
  quantity: z
    .number()
    .int("Quantity must be an integer")
    .positive("Quantity must be greater than zero"),
});

// Update stock request
export const extraItemStockSchema = z.object({
  stock: extraItemStockValueSchema,
});

export const createExtraItemSchema = z.object({
  name: extraItemNameSchema,
  price: extraItemPriceSchema,
  imageUrl: z
    .string()
    .trim()
    .url("Invalid image URL")
    .optional()
    .or(z.literal("")),
  category: extraItemCategorySchema.optional(),
  stock: extraItemStockSchema.optional(),
});

// Bulk stock reduction
export const extraItemBulkStockSchema = z.object({
  items: z
    .array(
      z.object({
        extraItemId: objectIdSchema,
        quantity: z
          .number()
          .int("Quantity must be an integer")
          .positive("Quantity must be greater than zero"),
      }),
    )
    .min(1, "At least one extra item is required"),
});

export type CreateExtraItemDTO = z.infer<typeof createExtraItemSchema>;

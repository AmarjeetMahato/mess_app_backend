import { z } from "zod";
import { Types } from "mongoose";
import {
  extraItemNameSchema,
  extraItemPriceSchema,
  extraItemCategorySchema,
  extraItemStockSchema,
} from "../base/common.js";

// -----------------------------------------
// CREATE EXTRA ITEM DTO
// -----------------------------------------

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

export type CreateExtraItemDTO = z.infer<typeof createExtraItemSchema>;

import z from "zod";
import {
  extraItemNameSchema,
  extraItemPriceSchema,
  extraItemCategorySchema,
  extraItemStockSchema,
} from "../base/common.js";

// -----------------------------------------
// UPDATE EXTRA ITEM DTO
// -----------------------------------------

export const updateExtraItemSchema = z
  .object({
    name: extraItemNameSchema.optional(),
    price: extraItemPriceSchema.optional(),
    imageUrl: z
      .string()
      .trim()
      .url("Invalid image URL")
      .optional()
      .or(z.literal("")),
    category: extraItemCategorySchema.optional(),
    stock: extraItemStockSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update the extra item",
  });

export type UpdateExtraItemDTO = z.infer<typeof updateExtraItemSchema>;

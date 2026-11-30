// -----------------------------------------
// COMMON SCHEMAS
// -----------------------------------------

import { Types } from "mongoose";
import z from "zod";

export const objectIdSchema = z
  .string()
  .refine((value) => Types.ObjectId.isValid(value), {
    message: "Invalid MongoDB ObjectId",
  });

export const extraItemCategorySchema = z.enum([
  "General",
  "Roti",
  "Sweet",
  "Beverage",
  "Side",
  "Dessert",
]);

export const extraItemNameSchema = z
  .string()
  .trim()
  .min(2, "Extra item name must contain at least 2 characters")
  .max(100, "Extra item name cannot exceed 100 characters");

export const extraItemPriceSchema = z
  .number()
  .min(0, "Price cannot be negative");

export const extraItemStockSchema = z
  .number()
  .int("Stock must be an integer")
  .min(-1, "Stock cannot be less than -1");

export const extraItemIdsSchema = z.object({
  extraItemIds: z
    .array(objectIdSchema)
    .min(1, "At least one extra item ID is required"),
});

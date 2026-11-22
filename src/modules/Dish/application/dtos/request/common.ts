import { z } from "zod";
import { VegType } from "../../../../../shared/enums/comman.js";

// ============================================
// COMMON VALIDATION
// ============================================

export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, {
    message: "Invalid MongoDB ObjectId",
  });

export const dishNameSchema = z
  .string()
  .trim()
  .min(2, { message: "Dish name must contain at least 2 characters" })
  .max(100, { message: "Dish name cannot exceed 100 characters" });

export const descriptionSchema = z
  .string()
  .trim()
  .max(1000, { message: "Description cannot exceed 1000 characters" });

export const priceSchema = z
  .number({
    error: "Price must be a valid number",
  })
  .min(0, { message: "Price cannot be negative" });

export const mrpSchema = z
  .number({
    error: "MRP must be a valid number",
  })
  .min(0, { message: "MRP cannot be negative" });

export const imageUrlSchema = z
  .string()
  .trim()
  .url({ message: "Please provide a valid image URL" })
  .or(z.literal(""));

export const imagesSchema = z
  .array(imageUrlSchema, {
    error: "Images must be an array of valid image URLs",
  })
  .max(10, { message: "Maximum 10 images are allowed" });

export const ingredientsSchema = z
  .array(
    z
      .string()
      .trim()
      .min(1, { message: "Ingredient cannot be empty" })
      .max(100, { message: "Ingredient cannot exceed 100 characters" }),
  )
  .max(50, { message: "Maximum 50 ingredients are allowed" });

export const allergensSchema = z
  .array(
    z
      .string()
      .trim()
      .min(1, { message: "Allergen cannot be empty" })
      .max(100, { message: "Allergen cannot exceed 100 characters" }),
  )
  .max(30, { message: "Maximum 30 allergens are allowed" });

export const spiceLevelSchema = z.enum(["Mild", "Medium", "Spicy"], {
  error: "Spice level must be Mild, Medium, or Spicy",
});

export const vegTypeSchema = z.enum(VegType, {
  error: "Invalid vegetarian type",
});

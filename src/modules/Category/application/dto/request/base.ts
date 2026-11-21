import { z } from "zod";

// Reusable MongoDB ObjectId validation
export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, {
    message: "Invalid MongoDB ObjectId",
  });

// Reusable field validations
export const categoryNameSchema = z
  .string()
  .trim()
  .min(2, "Category name must contain at least 2 characters")
  .max(100, "Category name cannot exceed 100 characters");

export const categorySlugSchema = z
  .string()
  .trim()
  .min(2, "Category slug must contain at least 2 characters")
  .max(100, "Category slug cannot exceed 100 characters")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: "Slug can contain only lowercase letters, numbers, and hyphens",
  });

export const categoryDescriptionSchema = z
  .string()
  .trim()
  .max(500, "Description cannot exceed 500 characters");

export const categoryImageSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || z.string().url().safeParse(value).success,
    "Image URL must be a valid URL",
  );

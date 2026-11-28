import { z } from "zod";

/* =========================================================
   COMMON VALIDATION
========================================================= */

// MongoDB ObjectId
export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, {
    message: "Invalid delivery zone ID.",
  });

// Zone code
export const deliveryZoneCodeSchema = z
  .string()
  .trim()
  .min(2, {
    message: "Zone code must contain at least 2 characters.",
  })
  .max(20, {
    message: "Zone code cannot exceed 20 characters.",
  })
  .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, {
    message:
      "Zone code can contain only letters, numbers, hyphens, and underscores.",
  })
  .transform((value) => value.toUpperCase());

// Postal code (Indian PIN code)
export const postalCodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9][0-9]{5}$/, {
    message: "Please provide a valid 6-digit Indian PIN code.",
  });

// Query boolean (avoids Boolean("false") === true)
export const queryBooleanSchema = z.preprocess(
  (value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  },
  z.boolean({
    message: "Value must be true or false.",
  }),
);

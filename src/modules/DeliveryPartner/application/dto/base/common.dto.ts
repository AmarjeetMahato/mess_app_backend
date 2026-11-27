import { z } from "zod";

// MongoDB ObjectId validation
export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, {
    message: "Invalid MongoDB ObjectId.",
  });

// Vehicle type
export const vehicleTypeSchema = z.enum(
  ["Bike", "Scooter", "Bicycle", "Other"],
  {
    message: "Vehicle type must be Bike, Scooter, Bicycle, or Other.",
  },
);

// Latitude validation
export const latitudeSchema = z
  .number({
    message: "Latitude must be a valid number.",
  })
  .min(-90, "Latitude cannot be less than -90.")
  .max(90, "Latitude cannot be greater than 90.");

// Longitude validation
export const longitudeSchema = z
  .number({
    message: "Longitude must be a valid number.",
  })
  .min(-180, "Longitude cannot be less than -180.")
  .max(180, "Longitude cannot be greater than 180.");

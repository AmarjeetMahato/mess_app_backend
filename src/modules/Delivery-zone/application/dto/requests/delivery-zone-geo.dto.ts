import z from "zod";

/* =========================================================
   GEOJSON VALIDATION
========================================================= */

// GeoJSON position: [longitude, latitude]
export const geoPositionSchema = z.tuple(
  [
    z
      .number({
        message: "Longitude must be a number.",
      })
      .min(-180, {
        message: "Longitude cannot be less than -180.",
      })
      .max(180, {
        message: "Longitude cannot exceed 180.",
      }),

    z
      .number({
        message: "Latitude must be a number.",
      })
      .min(-90, {
        message: "Latitude cannot be less than -90.",
      })
      .max(90, {
        message: "Latitude cannot exceed 90.",
      }),
  ],
  {
    message: "Each coordinate must contain longitude and latitude.",
  },
);

// A polygon ring must have at least four positions
// and its first and last positions must be identical.
export const geoLinearRingSchema = z
  .array(geoPositionSchema)
  .min(4, {
    message: "A polygon ring must contain at least 4 positions.",
  })
  .superRefine((positions, ctx) => {
    const first = positions[0];
    const last = positions[positions.length - 1];

    if (first && last && (first[0] !== last[0] || first[1] !== last[1])) {
      ctx.addIssue({
        code: "custom",
        message: "Polygon ring must be closed.",
      });
    }
  });

// GeoJSON Polygon
export const deliveryZoneBoundarySchema = z.object({
  type: z.literal("Polygon", {
    message: "Boundary type must be Polygon.",
  }),

  coordinates: z.array(geoLinearRingSchema).min(1, {
    message: "Polygon must contain at least one linear ring.",
  }),
});

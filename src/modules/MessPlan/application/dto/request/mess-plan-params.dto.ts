import z from "zod";
import type { ParamsDictionary } from "express-serve-static-core";

// --------------------------------------------------
// ROUTE PARAMS
// --------------------------------------------------

export const messPlanParamsSchema = z
  .object({
    restaurantId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid restaurant ID."),

    messPlanId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid mess plan ID."),
  })
  .strict();

// Restaurant-only params
export const restaurantParamsSchema = z
  .object({
    restaurantId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid restaurant ID."),
  })
  .strict();

// ------------------------------------------
// MESS PLAN STATUS
// ------------------------------------------

export const messPlanStatusSchema = z
  .object({
    isActive: z.boolean({
      error: "Mess plan status must be a boolean.",
    }),
  })
  .strict();

export type MessPlanStatusDTO = z.infer<typeof messPlanStatusSchema>;

// ------------------------------------------
// MESS PLAN POPULARITY
// ------------------------------------------

export const messPlanPopularitySchema = z
  .object({
    isPopular: z.boolean({
      error: "Mess plan popularity must be a boolean.",
    }),
  })
  .strict();

export type MessPlanPopularityDTO = z.infer<typeof messPlanPopularitySchema>;

export type MessPlanParamsDTO = z.infer<typeof messPlanParamsSchema>;

export type RestaurantParamsDTO = z.infer<typeof restaurantParamsSchema>;

// Route parameter types
export type RestaurantRouteParams = ParamsDictionary & {
  restaurantId: string;
};

export type MessPlanRouteParams = ParamsDictionary & {
  restaurantId: string;
  messPlanId: string;
};

export type MessPlanSlugParams = ParamsDictionary & {
  restaurantId: string;
  slug: string;
};

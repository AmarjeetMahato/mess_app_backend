// --------------------------------------------------
// UPDATE MESS PLAN
// --------------------------------------------------

import type z from "zod";
import { createMessPlanSchema } from "./mess-plan-create.dto.js";

export const updateMessPlanSchema = createMessPlanSchema
  .omit({})
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required to update the mess plan.",
  );

export type UpdateMessPlanDTO = z.infer<typeof updateMessPlanSchema>;

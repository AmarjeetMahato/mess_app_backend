import type { Model } from "mongoose";
import mongoose from "mongoose";
import { messPlanSchema } from "./mess.schema.js";
import type { IMessPlan } from "./mess.interface.js";

export const MessPlanModel: Model<IMessPlan> =
  mongoose.models["MessPlan"] ??
  mongoose.model<IMessPlan>("MessPlan", messPlanSchema);

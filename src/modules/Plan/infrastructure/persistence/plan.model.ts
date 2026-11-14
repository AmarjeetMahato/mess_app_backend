import type { Model } from "mongoose";
import { planSchema, type IPlan } from "./plan.schema.js";
import mongoose from "mongoose";

export const Plan: Model<IPlan> =
  mongoose.models["Plan"] ?? mongoose.model<IPlan>("Plan", planSchema);

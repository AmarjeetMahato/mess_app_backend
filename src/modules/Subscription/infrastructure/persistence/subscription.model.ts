import type { Model } from "mongoose";
import {
  subscriptionSchema,
  type ISubscription,
} from "./subscription.schema.js";
import mongoose from "mongoose";

export const Subscription: Model<ISubscription> =
  mongoose.models["Subscription"] ??
  mongoose.model<ISubscription>("Subscription", subscriptionSchema);

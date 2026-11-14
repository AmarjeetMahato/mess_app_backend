import type { Model } from "mongoose";
import {
  deliveryAssignmentSchema,
  type IDeliveryAssignment,
} from "./deliveryAssignment.schema.js";
import mongoose from "mongoose";

export const DeliveryAssignmentModel: Model<IDeliveryAssignment> =
  mongoose.models["DeliveryAssignment"] ??
  mongoose.model<IDeliveryAssignment>(
    "deliveryAssignment",
    deliveryAssignmentSchema,
  );

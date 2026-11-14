import mongoose from "mongoose";
import {
  locationSchema,
  type IDeliveryPartnerLocation,
} from "./deliveryPartnerLocation.schema.js";

export const DeliveryPartnerLocation =
  mongoose.models["DeliveryPartnerLocation"] ??
  mongoose.model<IDeliveryPartnerLocation>(
    "DeliveryPartnerLocation",
    locationSchema,
  );

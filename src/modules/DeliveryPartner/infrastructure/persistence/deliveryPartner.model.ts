import mongoose, { Model } from "mongoose";
import {
  deliveryPartnerSchema,
  type IDeliveryPartner,
} from "./deliveryPartner.schema.js";

export const DeliveryPartner: Model<IDeliveryPartner> =
  mongoose.models["DeliveryPartner"] ??
  mongoose.model<IDeliveryPartner>("DeliveryPartner", deliveryPartnerSchema);

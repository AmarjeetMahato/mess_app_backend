import mongoose, { Model } from "mongoose";
import { deliveryPartnerSchema } from "./deliveryPartner.schema.js";
import type { IDeliveryPartner } from "./deliveryPatner.interface.js";

export const DeliveryPartner: Model<IDeliveryPartner> =
  mongoose.models["DeliveryPartner"] ??
  mongoose.model<IDeliveryPartner>("DeliveryPartner", deliveryPartnerSchema);

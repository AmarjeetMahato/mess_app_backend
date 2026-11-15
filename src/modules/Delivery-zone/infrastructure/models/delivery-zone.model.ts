import mongoose from "mongoose";
import type { Model } from "mongoose";

import type { IDeliveryZone } from "./delivery-zone.interface.js";
import { deliveryZoneSchema } from "./delivery-zone.schema.js";

export const DeliveryZoneModel: Model<IDeliveryZone> =
  mongoose.models["DeliveryZone"] ??
  mongoose.model<IDeliveryZone>("DeliveryZone", deliveryZoneSchema);

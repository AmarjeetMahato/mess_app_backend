import type { Types } from "mongoose";
import type { IDeliveryZone } from "../models/delivery-zone.interface.js";

export type DeliveryZoneCreateData = Omit<
  Partial<IDeliveryZone>,
  "createdBy"
> & {
  createdBy: Types.ObjectId;
};

export type DeliveryZoneUpdateData = Partial<
  Pick<
    IDeliveryZone,
    | "code"
    | "name"
    | "description"
    | "city"
    | "state"
    | "country"
    | "postalCodes"
    | "boundary"
    | "deliveryFee"
    | "freeDeliveryAbove"
    | "minimumOrderAmount"
    | "estimatedDeliveryMinutes"
    | "priority"
  >
> & {
  updatedBy: Types.ObjectId;
};

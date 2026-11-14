import mongoose, { Model } from "mongoose";
import { addressSchema, type IAddress } from "./address.schema.js";

export const AddressModel: Model<IAddress> =
  mongoose.models["Address"] ??
  mongoose.model<IAddress>("Address", addressSchema);

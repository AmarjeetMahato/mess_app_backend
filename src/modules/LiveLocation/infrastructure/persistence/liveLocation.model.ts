import mongoose, { Model } from "mongoose";
import {
  liveLocationSchema,
  type ILiveLocation,
} from "./liveLocation.schema.js";

export const LiveLocation: Model<ILiveLocation> =
  mongoose.models["LiveLocation"] ||
  mongoose.model<ILiveLocation>("LiveLocation", liveLocationSchema);

import mongoose, { Model } from "mongoose";
import { otpSchema, type IOtp } from "./otp.schema.js";

export const Otp: Model<IOtp> =
  mongoose.models["Otp"] || mongoose.model<IOtp>("Otp", otpSchema);

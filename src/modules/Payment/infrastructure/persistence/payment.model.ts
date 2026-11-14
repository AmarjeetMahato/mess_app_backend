import mongoose, { Model } from "mongoose";
import { paymentSchema, type IPayment } from "./payment.schema.js";

export const Payment: Model<IPayment> =
  mongoose.models["Payment"] ??
  mongoose.model<IPayment>("Payment", paymentSchema);

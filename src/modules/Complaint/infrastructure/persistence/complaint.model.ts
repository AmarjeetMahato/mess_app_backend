import mongoose, { Model } from "mongoose";

import { complaintSchema, type IComplaint } from "./complaint.schema.js";

export const ComplaintModel: Model<IComplaint> =
  mongoose.models["Complaint"] ??
  mongoose.model<IComplaint>("complaint", complaintSchema);

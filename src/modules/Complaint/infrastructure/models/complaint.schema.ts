import mongoose, { Document, Schema } from "mongoose";
import {
  ComplaintStatus,
  ComplaintPriority,
} from "../../../../shared/enums/comman.js";
export interface IComplaint extends Document {
  ticketId: string;
  userId: mongoose.Types.ObjectId;
  orderId?: mongoose.Types.ObjectId | null;
  subscriptionId?: mongoose.Types.ObjectId | null;
  category: string;
  subject: string;
  message: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  assignedTo?: mongoose.Types.ObjectId | null;
  resolution: string;
  resolvedAt?: Date | null;
  attachments: string[];
  createdAt: Date;
  updatedAt: Date;
}
export const complaintSchema = new Schema<IComplaint>(
  {
    ticketId: { type: String, required: true, unique: true, index: true },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    orderId: { type: Schema.Types.ObjectId, ref: "Order", default: null },
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      default: null,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Food Quality",
        "Late Delivery",
        "Wrong Item",
        "Payment",
        "Subscription",
        "Hygiene",
        "Behaviour",
        "Other",
      ],
    },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(ComplaintStatus),
      default: ComplaintStatus.OPEN,
      index: true,
    },
    priority: {
      type: String,
      enum: Object.values(ComplaintPriority),
      default: ComplaintPriority.MEDIUM,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", default: null },
    resolution: { type: String, default: "" },
    resolvedAt: { type: Date, default: null },
    attachments: { type: [String], default: [] },
  },
  { timestamps: true },
);

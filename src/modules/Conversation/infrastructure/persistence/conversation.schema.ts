import mongoose, { Document, Schema } from "mongoose";

// ADDITIVE ONLY — This file is new. It does NOT modify User / Order / DeliveryAssignment.
// Old data stays 100% safe. New fields are optional / have defaults.

export type ConversationType =
  | "order"
  | "subscription"
  | "support"
  | "delivery";
export type MessageType = "text" | "image" | "location" | "system" | "audio";

export interface IConversation extends Document {
  type: ConversationType;
  orderId?: mongoose.Types.ObjectId | null;
  subscriptionId?: mongoose.Types.ObjectId | null;
  complaintId?: mongoose.Types.ObjectId | null;
  deliveryAssignmentId?: mongoose.Types.ObjectId | null;
  participants: mongoose.Types.ObjectId[]; // [customerId, deliveryPartnerUserId, adminId]
  participantRoles: Record<string, string>;
  lastMessageAt: Date | null;
  lastMessagePreview: string;
  unreadCount: Record<string, number>; // { userId: count } — cache only, recompute from Message if needed
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const conversationSchema = new Schema<IConversation>(
  {
    type: {
      type: String,
      enum: ["order", "subscription", "support", "delivery"],
      required: true,
      index: true,
    },
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      default: null,
      index: true,
    },
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      default: null,
    },
    complaintId: {
      type: Schema.Types.ObjectId,
      ref: "Complaint",
      default: null,
    },
    deliveryAssignmentId: {
      type: Schema.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
      index: true,
    },
    participants: {
      type: [Schema.Types.ObjectId],
      ref: "User",
      required: true,
      index: true,
    },
    participantRoles: { type: Schema.Types.Mixed, default: {} },
    lastMessageAt: { type: Date, default: null, index: true },
    lastMessagePreview: { type: String, default: "" },
    unreadCount: { type: Schema.Types.Mixed, default: {} },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
conversationSchema.index({ participants: 1, lastMessageAt: -1 });
conversationSchema.index({ orderId: 1, type: 1 });
conversationSchema.index({ deliveryAssignmentId: 1, type: 1 });

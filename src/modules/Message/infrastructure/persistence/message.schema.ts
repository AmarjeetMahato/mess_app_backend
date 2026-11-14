import mongoose, { Document, Schema } from "mongoose";
import type { MessageType } from "../../../Conversation/infrastructure/persistence/conversation.schema.js";

export interface IMessage extends Document {
  conversationId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  senderRole: string;
  type: MessageType;
  text: string;
  imageUrl: string;
  // For live location messages / location sharing
  location?: {
    type: "Point";
    coordinates: [number, number];
    accuracy?: number;
  } | null;
  isRead: boolean;
  readBy: mongoose.Types.ObjectId[];
  deliveredAt: Date | null;
  readAt: Date | null;
  isDeleted: boolean; // soft delete — never hard delete chat
  replyToId?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}
export const messageSchema = new Schema<IMessage>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    senderRole: { type: String, default: "customer" },
    type: {
      type: String,
      enum: ["text", "image", "location", "system", "audio"],
      default: "text",
    },
    text: { type: String, default: "", maxlength: 5000 },
    imageUrl: { type: String, default: "" },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: undefined }, // [lng, lat]
      accuracy: { type: Number, default: 0 },
    },
    isRead: { type: Boolean, default: false, index: true },
    readBy: { type: [Schema.Types.ObjectId], ref: "User", default: [] },
    deliveredAt: { type: Date, default: null },
    readAt: { type: Date, default: null },
    isDeleted: { type: Boolean, default: false },
    replyToId: { type: Schema.Types.ObjectId, ref: "Message", default: null },
  },
  { timestamps: true },
);
messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ location: "2dsphere" });

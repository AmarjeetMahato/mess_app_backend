import mongoose, { Model } from "mongoose";
import {
  conversationSchema,
  type IConversation,
} from "./conversation.schema.js";

export const ConversationModel: Model<IConversation> =
  mongoose.models["Conversation"] ??
  mongoose.model<IConversation>("Conversation", conversationSchema);

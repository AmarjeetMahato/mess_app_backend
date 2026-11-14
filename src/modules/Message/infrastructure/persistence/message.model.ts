import mongoose, { Model } from "mongoose";
import { messageSchema, type IMessage } from "./message.schema.js";

export const MessageModel: Model<IMessage> =
  mongoose.models["Message"] ??
  mongoose.model<IMessage>("Message", messageSchema);

import mongoose from "mongoose";
import {
  notificationSchema,
  type INotification,
} from "./notification.schema.js";

export const Notification =
  mongoose.models["Notification"] ||
  mongoose.model<INotification>("Notification", notificationSchema);

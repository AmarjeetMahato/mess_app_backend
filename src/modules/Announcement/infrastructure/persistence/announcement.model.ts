import mongoose, { Model } from "mongoose";
import {
  announcementSchema,
  type IAnnouncement,
} from "./announcement.schema.js";

export const AnnouncementModel: Model<IAnnouncement> =
  mongoose.models["Address"] ??
  mongoose.model<IAnnouncement>("Address", announcementSchema);

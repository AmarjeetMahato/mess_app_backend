import mongoose, { type Model } from "mongoose";

import { userSchema, type UserPersistence } from "./user.schema.js";

export const UserModel: Model<UserPersistence> =
  mongoose.models["User"] ??
  mongoose.model<UserPersistence>("User", userSchema);

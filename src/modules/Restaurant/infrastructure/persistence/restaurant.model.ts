import type { Model } from "mongoose";
import { restaurantSchema, type IRestaurant } from "./restaurant.schema.js";
import mongoose from "mongoose";

export const Restaurant: Model<IRestaurant> =
  mongoose.models["Restaurant"] ||
  mongoose.model<IRestaurant>("Restaurant", restaurantSchema);

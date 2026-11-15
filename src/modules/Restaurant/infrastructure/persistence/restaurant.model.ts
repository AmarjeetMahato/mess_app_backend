import type { Model } from "mongoose";
import mongoose from "mongoose";
import type { IRestaurant } from "./restaurant.interface.js";
import { restaurantSchema } from "./restaurant.schema.js";

export const RestaurantModel: Model<IRestaurant> =
  mongoose.models["Restaurant"] ??
  mongoose.model<IRestaurant>("Restaurant", restaurantSchema);

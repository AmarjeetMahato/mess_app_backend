import type { Model } from "mongoose";
import { reviewSchema, type IReview } from "./review.schema.js";
import mongoose from "mongoose";

export const Review: Model<IReview> =
  mongoose.models["Review"] ?? mongoose.model<IReview>("Review", reviewSchema);

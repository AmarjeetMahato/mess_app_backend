import mongoose, { Document, Schema } from "mongoose";
import type { IExtraItem } from "./extraItem.interface.js";

export const extraItemSchema = new Schema<IExtraItem>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    imageUrl: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "General",
      enum: ["General", "Roti", "Sweet", "Beverage", "Side", "Dessert"],
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    stock: {
      type: Number,
      default: -1,
      min: -1,
      validate: {
        validator: Number.isInteger,
        message: "Stock must be an integer",
      },
    },

    // Audit fields
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    deletedAt: {
      type: Date,
      default: null,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Restaurant-specific extra item listing
extraItemSchema.index({
  restaurantId: 1,
  isDeleted: 1,
  isActive: 1,
});

// Filter extra items by category
extraItemSchema.index({
  restaurantId: 1,
  category: 1,
  isDeleted: 1,
});

// Search/sort extra items by name
extraItemSchema.index({
  restaurantId: 1,
  name: 1,
  isDeleted: 1,
});

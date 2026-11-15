import mongoose, { Document, Schema } from "mongoose";

export interface IAddress extends Document {
  // User reference
  userId: mongoose.Types.ObjectId;

  // Address type
  label: "Hostel" | "Home" | "Office" | "Other";

  // Receiver details
  receiverName: string;
  receiverPhone: string;

  // Address details
  addressLine1: string;
  addressLine2: string;
  hostel: string;
  room: string;
  landmark: string;

  // Geographic address
  city: string;
  state: string;
  postalCode: string;
  country: string;

  // GPS coordinates
  latitude?: number;
  longitude?: number;

  // Delivery management
  zoneCode: string;
  isDefault: boolean;
  isActive: boolean;

  // Soft delete
  deletedAt: Date | null;
  deletedBy: mongoose.Types.ObjectId | null;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export const addressSchema = new Schema<IAddress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    label: {
      type: String,
      enum: ["Hostel", "Home", "Office", "Other"],
      default: "Hostel",
    },

    receiverName: { type: String, required: true, trim: true },

    receiverPhone: {
      type: String,
      required: true,
      trim: true,
    },

    // Address information
    addressLine1: {
      type: String,
      required: true,
      trim: true,
    },

    addressLine2: {
      type: String,
      default: "",
      trim: true,
    },

    hostel: {
      type: String,
      default: "",
      trim: true,
    },

    room: {
      type: String,
      default: "",
      trim: true,
    },

    landmark: { type: String, default: "", trim: true },

    // Location information
    city: { type: String, required: true, trim: true },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    postalCode: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      default: "India",
    },

    latitude: {
      type: Number,
    },

    longitude: {
      type: Number,
    },

    // Delivery management
    zoneCode: {
      type: String,
      default: "NC-01",
      index: true,
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },

    deletedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

addressSchema.index({ userId: 1, isDefault: 1 });
addressSchema.index({ userId: 1, isActive: 1 });
addressSchema.index({ userId: 1, deletedAt: 1 });
addressSchema.index({ userId: 1, deletedBy: 1 });

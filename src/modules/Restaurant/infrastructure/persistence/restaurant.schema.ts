import mongoose, { Document, Schema } from "mongoose";
export interface IRestaurant extends Document {
  name: string;
  slug: string;
  description: string;
  ownerId: mongoose.Types.ObjectId;
  phone: string;
  address: string;
  zoneCodes: string[];
  isOpen: boolean;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  avgPrepMinutes: number;
  deliveryFee: number;
  minOrderValue: number;
  ratingAvg: number;
  ratingCount: number;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}
export const restaurantSchema = new Schema<IRestaurant>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "" },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    zoneCodes: { type: [String], default: [], index: true },
    isOpen: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    openingTime: { type: String, default: "07:00" },
    closingTime: { type: String, default: "22:00" },
    avgPrepMinutes: { type: Number, default: 30 },
    deliveryFee: { type: Number, default: 0 },
    minOrderValue: { type: Number, default: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true },
);

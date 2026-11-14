import mongoose, { Document, Schema } from "mongoose";
export interface IExtraItem extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  isActive: boolean;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}
export const extraItemSchema = new Schema<IExtraItem>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, default: "" },
    category: {
      type: String,
      default: "General",
      enum: ["General", "Roti", "Sweet", "Beverage", "Side", "Dessert"],
    },
    isActive: { type: Boolean, default: true },
    stock: { type: Number, default: -1 },
  },
  { timestamps: true },
);

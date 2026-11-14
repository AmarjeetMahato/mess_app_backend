import mongoose, { Document, Schema } from "mongoose";
import { MealSlot } from "../../../../shared/enums/comman.js";
export interface IMenuItem {
  dishId: mongoose.Types.ObjectId;
  nameSnapshot: string;
}
export interface IWeeklyMenu extends Document {
  restaurantId: mongoose.Types.ObjectId;
  weekStartDate: Date;
  dayOfWeek: number;
  date: Date;
  slot: MealSlot;
  items: IMenuItem[];
  isPublished: boolean;
  note: string;
  createdAt: Date;
  updatedAt: Date;
}
const ItemSchema = new Schema<IMenuItem>(
  {
    dishId: { type: Schema.Types.ObjectId, ref: "Dish", required: true },
    nameSnapshot: { type: String, required: true },
  },
  { _id: false },
);
export const weeklyMenuSchema = new Schema<IWeeklyMenu>(
  {
    restaurantId: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    weekStartDate: { type: Date, required: true, index: true },
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
    date: { type: Date, required: true, index: true },
    slot: { type: String, enum: Object.values(MealSlot), required: true },
    items: { type: [ItemSchema], default: [] },
    isPublished: { type: Boolean, default: false },
    note: { type: String, default: "" },
  },
  { timestamps: true },
);
weeklyMenuSchema.index({ restaurantId: 1, date: 1, slot: 1 }, { unique: true });
weeklyMenuSchema.index({ restaurantId: 1, weekStartDate: 1 });

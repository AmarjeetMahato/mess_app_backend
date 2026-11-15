import type { Types } from "mongoose";

export interface IRestaurant {
  name: string;
  slug: string;
  description: string;

  ownerId: Types.ObjectId;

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

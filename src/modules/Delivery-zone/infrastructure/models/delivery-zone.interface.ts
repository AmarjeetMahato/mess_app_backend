import type { Types } from "mongoose";

export interface IDeliveryZone {
  code: string;
  name: string;
  description: string;

  city: string;
  state: string;
  country: string;

  postalCodes: string[];

  boundary: {
    type: "Polygon";
    coordinates: number[][][];
  };

  deliveryFee: number;
  freeDeliveryAbove: number | null;
  minimumOrderAmount: number;

  estimatedDeliveryMinutes: number;
  priority: number;

  isActive: boolean;

  deletedAt: Date | null;
  deletedBy: Types.ObjectId | null;

  createdAt: Date;
  updatedAt: Date;
}

import type { GeoCoordinates } from "./delivery-zone.entity.js";

export interface DeliveryZoneEntityProps {
  id: string;
  code: string;
  name: string;
  description: string;

  city: string;
  state: string;
  country: string;

  postalCodes: string[];
  boundary: GeoCoordinates;

  deliveryFee: number;
  freeDeliveryAbove: number | null;
  minimumOrderAmount: number;

  estimatedDeliveryMinutes: number;
  priority: number;

  isActive: boolean;

  // Audit fields
  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;
  deletedAt: Date | null;

  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

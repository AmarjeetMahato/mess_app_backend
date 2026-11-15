import type { DeliveryZoneEntity } from "../../../domain/entities/delivery-zone.entity.js";

export interface IDeliveryZoneService {
  resolveZone(input: {
    postalCode: string;
    latitude?: number;
    longitude?: number;
  }): Promise<DeliveryZoneEntity | null>;
}

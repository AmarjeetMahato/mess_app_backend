import type { DeliveryZoneEntity } from "../../../domain/entities/delivery-zone.entity.js";
import type { DeliveryZoneEntityProps } from "../../../domain/entities/delivery-zone.interface.js";
import type { DeliveryZoneRepositoryQuery } from "../../../domain/types/delivery-zone.types.js";

export interface DeliveryZoneRepositoryResult {
  items: DeliveryZoneEntity[];
  totalItems: number;
}

export interface IDeliveryZoneRepository {
  // CREATE
  create(deliveryZone: DeliveryZoneEntity): Promise<DeliveryZoneEntity>;

  // FIND
  findById(id: string): Promise<DeliveryZoneEntity | null>;

  findByCode(code: string): Promise<DeliveryZoneEntity | null>;

  findByPostalCode(postalCode: string): Promise<DeliveryZoneEntity | null>;

  findByCoordinates(
    longitude: number,
    latitude: number,
  ): Promise<DeliveryZoneEntity | null>;

  // LIST
  findAll(
    query: DeliveryZoneRepositoryQuery,
  ): Promise<DeliveryZoneRepositoryResult>;

  findAllActive(): Promise<DeliveryZoneEntity[]>;

  // VALIDATION
  existsByCode(code: string, excludeId?: string): Promise<boolean>;

  // UPDATE
  update(
    id: string,
    data: Partial<
      Omit<
        DeliveryZoneEntityProps,
        "id" | "createdAt" | "updatedAt" | "createdBy"
      >
    >,
  ): Promise<DeliveryZoneEntity | null>;

  updateStatus(
    id: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<DeliveryZoneEntity | null>;

  // SOFT DELETE
  softDelete(id: string, deletedBy: string): Promise<DeliveryZoneEntity | null>;

  // RESTORE
  restore(id: string, updatedBy: string): Promise<DeliveryZoneEntity | null>;
}

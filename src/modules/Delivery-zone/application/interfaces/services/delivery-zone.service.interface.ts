import type { DeliveryZoneEntity } from "../../../domain/entities/delivery-zone.entity.js";
import type { DeliveryZoneParamsDTO } from "../../dto/requests/delievery-zone-params.dto.js";
import type {
  CreateDeliveryZoneDTO,
  DeliveryZoneLookupDTO,
  DeliveryZoneStatusDTO,
} from "../../dto/requests/delivery-zone-create.dto.js";
import type { DeliveryZoneQueryDTO } from "../../dto/requests/delivery-zone-query.dto.js";
import type { UpdateDeliveryZoneDTO } from "../../dto/requests/delivery-zone-update.dto.js";
import type { DeliveryZoneAdminResponseDTO } from "../../dto/responses/delivery-zone-admin-response.dto.js";
import type {
  DeliveryZoneListResponseDTO,
  DeliveryZoneResponseDTO,
  DeliveryZoneAvailabilityResponseDTO,
} from "../../dto/responses/delivery-zone-response.dto.js";

export interface IDeliveryZoneService {
  resolveZone(input: {
    postalCode: string;
    latitude?: number;
    longitude?: number;
  }): Promise<DeliveryZoneEntity | null>;
  // CREATE
  createDeliveryZone(
    createdBy: string,
    data: CreateDeliveryZoneDTO,
  ): Promise<DeliveryZoneAdminResponseDTO>;

  // GET BY ID (ADMIN)
  getDeliveryZoneById(
    params: DeliveryZoneParamsDTO,
  ): Promise<DeliveryZoneAdminResponseDTO>;

  // GET BY CODE (ADMIN)
  getDeliveryZoneByCode(code: string): Promise<DeliveryZoneAdminResponseDTO>;

  // GET ALL (ADMIN)
  getAllDeliveryZones(
    query: DeliveryZoneQueryDTO,
  ): Promise<DeliveryZoneListResponseDTO>;

  // GET ALL ACTIVE (CUSTOMER)
  getActiveDeliveryZones(): Promise<DeliveryZoneResponseDTO[]>;

  // CHECK DELIVERY AVAILABILITY (CUSTOMER)
  checkDeliveryAvailability(
    data: DeliveryZoneLookupDTO,
  ): Promise<DeliveryZoneAvailabilityResponseDTO>;

  // UPDATE
  updateDeliveryZone(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
    data: UpdateDeliveryZoneDTO,
  ): Promise<DeliveryZoneAdminResponseDTO>;

  // UPDATE STATUS
  updateDeliveryZoneStatus(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
    data: DeliveryZoneStatusDTO,
  ): Promise<DeliveryZoneAdminResponseDTO>;

  // SOFT DELETE
  deleteDeliveryZone(
    params: DeliveryZoneParamsDTO,
    deletedBy: string,
  ): Promise<DeliveryZoneAdminResponseDTO>;

  // RESTORE
  restoreDeliveryZone(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
  ): Promise<DeliveryZoneAdminResponseDTO>;
}

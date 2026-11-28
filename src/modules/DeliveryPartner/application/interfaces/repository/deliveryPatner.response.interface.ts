import { Types } from "mongoose";
import type { DeliveryPartnerEntity } from "../../../domain/entity/deliveryPatner.entity.js";
import type {
  DeliveryPartnerQueryDTO,
  AvailableDeliveryPartnersQueryDTO,
} from "../../dto/request/delivery-partner-query.dto.js";
import type { CreateDeliveryPartnerDTO } from "../../dto/request/delivery-partner-create.dto.js";

export interface IDeliveryPartnerRepository {
  // ==========================================
  // CREATE
  // ==========================================

  create(data: CreateDeliveryPartnerDTO): Promise<DeliveryPartnerEntity>;

  // ==========================================
  // FIND
  // ==========================================

  findById(deliveryPartnerId: string): Promise<DeliveryPartnerEntity | null>;

  findByUserId(userId: string): Promise<DeliveryPartnerEntity | null>;

  findByVehicleNumber(
    vehicleNumber: string,
  ): Promise<DeliveryPartnerEntity | null>;

  findByLicenseNumber(
    licenseNumber: string,
  ): Promise<DeliveryPartnerEntity | null>;

  existsByUserId(userId: string): Promise<boolean>;

  existsByVehicleNumber(
    vehicleNumber: string,
    excludeId?: string,
  ): Promise<boolean>;

  existsByLicenseNumber(
    licenseNumber: string,
    excludeId?: string,
  ): Promise<boolean>;

  // ==========================================
  // UPDATE PROFILE
  // ==========================================

  update(
    deliveryPartnerId: string,
    data: Partial<DeliveryPartnerEntity>,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // LOCATION
  // ==========================================

  updateLocation(
    deliveryPartnerId: string,
    latitude: number,
    longitude: number,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // ONLINE / OFFLINE
  // ==========================================

  updateOnlineStatus(
    deliveryPartnerId: string,
    isOnline: boolean,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // AVAILABILITY
  // ==========================================

  updateAvailability(
    deliveryPartnerId: string,
    isAvailable: boolean,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // VERIFICATION
  // ==========================================

  verify(
    deliveryPartnerId: string,
    verifiedBy: string,
    verifiedAt: Date,
  ): Promise<DeliveryPartnerEntity | null>;

  reject(
    deliveryPartnerId: string,
    rejectionReason: string,
    rejectedBy: string,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // SUSPENSION
  // ==========================================

  suspend(
    deliveryPartnerId: string,
    suspendedBy: string,
    suspensionReason: string,
    suspendedAt: Date,
  ): Promise<DeliveryPartnerEntity | null>;

  reactivate(
    deliveryPartnerId: string,
    reactivatedBy: string,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // DELIVERY STATISTICS
  // ==========================================

  incrementTotalDeliveries(
    deliveryPartnerId: string,
  ): Promise<DeliveryPartnerEntity | null>;

  updateRating(
    deliveryPartnerId: string,
    rating: number,
  ): Promise<DeliveryPartnerEntity | null>;

  // ==========================================
  // ADMIN LISTING
  // ==========================================

  findAll(query: DeliveryPartnerQueryDTO): Promise<{
    items: DeliveryPartnerEntity[];
    totalItems: number;
  }>;

  // ==========================================
  // AVAILABLE DELIVERY PARTNERS
  // ==========================================

  findAvailablePartners(query: AvailableDeliveryPartnersQueryDTO): Promise<{
    items: DeliveryPartnerEntity[];
    totalItems: number;
  }>;

  // ==========================================
  // DELETE
  // ==========================================

  delete(deliveryPartnerId: string): Promise<boolean>;
}

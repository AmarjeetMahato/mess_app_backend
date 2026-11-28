import type {
  VerifyDeliveryPartnerDTO,
  RejectDeliveryPartnerDTO,
} from "../../dto/request/delivery-partner-admin.dto.js";
import type {
  CreateDeliveryPartnerDTO,
  SuspendDeliveryPartnerDTO,
  ReactivateDeliveryPartnerDTO,
} from "../../dto/request/delivery-partner-create.dto.js";
import type { UpdateDeliveryPartnerLocationDTO } from "../../dto/request/delivery-partner-location.dto.js";
import type {
  DeliveryPartnerQueryDTO,
  AvailableDeliveryPartnersQueryDTO,
} from "../../dto/request/delivery-partner-query.dto.js";
import type {
  UpdateDeliveryPartnerOnlineStatusDTO,
  UpdateDeliveryPartnerAvailabilityDTO,
} from "../../dto/request/delivery-partner-status.dto.js";
import type { UpdateDeliveryPartnerDTO } from "../../dto/request/delivery-partner-update.dto.js";
import type { DeliveryPartnerParamsDTO } from "../../dto/request/delivery-patner-params.dto.js";
import type { DeliveryPartnerAdminResponseDTO } from "../../dto/response/delivery-partner-admin.response.dto.js";
import type { DeliveryPartnerLocationResponseDTO } from "../../dto/response/delivery-partner-location.response.dto.js";
import type {
  AdminDeliveryPartnerListResponseDTO,
  AvailableDeliveryPartnerListResponseDTO,
} from "../../dto/response/delivery-partner-query.response.dto.js";
import type {
  DeliveryPartnerOnlineStatusResponseDTO,
  DeliveryPartnerAvailabilityResponseDTO,
  DeliveryPartnerOperationalStatusResponseDTO,
} from "../../dto/response/delivery-partner-status.response.dto.js";
import type { DeliveryPartnerUserResponseDTO } from "../../dto/response/delivery-partner-user.response.dto.js";
import type { DeliveryPartnerResponseDTO } from "../../dto/response/delivery-partner.response.dto.js";
import type {
  DeliveryPartnerVerificationResponseDTO,
  DeliveryPartnerSuspensionResponseDTO,
  DeliveryPartnerReactivationResponseDTO,
} from "../../dto/response/elivery-partner-verification.response.dto.js";

export interface IDeliveryPartnerService {
  // ==========================================
  // DELIVERY PARTNER PROFILE
  // ==========================================

  createDeliveryPartner(
    userId: string,
    data: CreateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerResponseDTO>;

  getMyDeliveryPartner(userId: string): Promise<DeliveryPartnerResponseDTO>;

  updateMyDeliveryPartner(
    userId: string,
    data: UpdateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerResponseDTO>;

  // ==========================================
  // LOCATION
  // ==========================================

  updateMyLocation(
    userId: string,
    data: UpdateDeliveryPartnerLocationDTO,
  ): Promise<DeliveryPartnerLocationResponseDTO>;

  getDeliveryPartnerLocation(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerLocationResponseDTO>;

  // ==========================================
  // ONLINE / OFFLINE STATUS
  // ==========================================

  updateOnlineStatus(
    userId: string,
    data: UpdateDeliveryPartnerOnlineStatusDTO,
  ): Promise<DeliveryPartnerOnlineStatusResponseDTO>;

  // ==========================================
  // AVAILABILITY
  // ==========================================

  updateAvailability(
    userId: string,
    data: UpdateDeliveryPartnerAvailabilityDTO,
  ): Promise<DeliveryPartnerAvailabilityResponseDTO>;

  // ==========================================
  // OPERATIONAL STATUS
  // ==========================================

  getMyOperationalStatus(
    userId: string,
  ): Promise<DeliveryPartnerOperationalStatusResponseDTO>;

  // ==========================================
  // CUSTOMER OPERATIONS
  // ==========================================

  getDeliveryPartnerForCustomer(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerUserResponseDTO>;

  // ==========================================
  // ADMIN - DELIVERY PARTNER MANAGEMENT
  // ==========================================

  getDeliveryPartnerById(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerAdminResponseDTO>;

  getAllDeliveryPartners(
    query: DeliveryPartnerQueryDTO,
  ): Promise<AdminDeliveryPartnerListResponseDTO>;

  getAvailableDeliveryPartners(
    query: AvailableDeliveryPartnersQueryDTO,
  ): Promise<AvailableDeliveryPartnerListResponseDTO>;

  // ==========================================
  // ADMIN - VERIFICATION
  // ==========================================

  verifyDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    verifiedBy: string,
    data: VerifyDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerVerificationResponseDTO>;

  rejectDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    rejectedBy: string,
    data: RejectDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerVerificationResponseDTO>;

  // ==========================================
  // ADMIN - SUSPENSION
  // ==========================================

  suspendDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    suspendedBy: string,
    data: SuspendDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerSuspensionResponseDTO>;

  reactivateDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    reactivatedBy: string,
    data: ReactivateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerReactivationResponseDTO>;

  // ==========================================
  // DELIVERY / RATING OPERATIONS
  // ==========================================

  incrementTotalDeliveries(deliveryPartnerId: string): Promise<void>;

  updateRating(deliveryPartnerId: string, rating: number): Promise<void>;

  // ==========================================
  // DELETE
  // ==========================================

  deleteDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    deletedBy: string,
  ): Promise<void>;
}

import type {
  DeliveryPartnerUserSummaryDTO,
  DeliveryPartnerLocationDTO,
  DeliveryPartnerRatingDTO,
} from "./delivery-partner-base.response.dto.js";

export interface DeliveryPartnerAdminResponseDTO {
  id: string;

  user: DeliveryPartnerUserSummaryDTO;

  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;

  isOnline: boolean;
  isAvailable: boolean;

  location?: DeliveryPartnerLocationDTO;

  totalDeliveries: number;

  rating: DeliveryPartnerRatingDTO;

  isVerified: boolean;
  verifiedBy?: string;
  verifiedAt?: string;

  rejectionReason?: string;

  isSuspended: boolean;
  suspendedBy?: string;
  suspendedAt?: string;
  suspensionReason?: string;

  createdBy?: string;
  updatedBy?: string;

  createdAt: string;
  updatedAt: string;
}

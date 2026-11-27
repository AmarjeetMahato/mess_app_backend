import type {
  DeliveryPartnerLocationDTO,
  DeliveryPartnerRatingDTO,
} from "./delivery-partner-base.response.dto.js";

export interface DeliveryPartnerResponseDTO {
  id: string;

  userId: string;

  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;

  isOnline: boolean;
  isAvailable: boolean;

  location?: DeliveryPartnerLocationDTO;

  totalDeliveries: number;

  rating: DeliveryPartnerRatingDTO;

  isVerified: boolean;
  isSuspended: boolean;

  createdAt: string;
  updatedAt: string;
}

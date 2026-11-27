export interface DeliveryPartnerUserSummaryDTO {
  id: string;
  name: string;
  profileImage?: string;
}

export interface DeliveryPartnerLocationDTO {
  latitude: number;
  longitude: number;
  updatedAt?: string;
}

export interface DeliveryPartnerVehicleDTO {
  vehicleType: string;
  vehicleNumber: string;
}

export interface DeliveryPartnerRatingDTO {
  average: number;
  count: number;
}

export interface DeliveryPartnerBaseResponseDTO {
  id: string;
  userId: string;

  vehicleType: string;
  vehicleNumber: string;

  isOnline: boolean;
  isAvailable: boolean;

  totalDeliveries: number;

  rating: DeliveryPartnerRatingDTO;

  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerUserResponseDTO {
  id: string;

  user: DeliveryPartnerUserSummaryDTO;

  vehicle: DeliveryPartnerVehicleDTO;

  location?: DeliveryPartnerLocationDTO;

  rating: DeliveryPartnerRatingDTO;

  totalDeliveries: number;
}

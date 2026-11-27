export interface DeliveryPartnerOnlineStatusResponseDTO {
  id: string;
  isOnline: boolean;
  updatedAt: string;
}

export interface DeliveryPartnerAvailabilityResponseDTO {
  id: string;
  isAvailable: boolean;
  updatedAt: string;
}

export interface DeliveryPartnerOperationalStatusResponseDTO {
  id: string;

  isOnline: boolean;
  isAvailable: boolean;

  isVerified: boolean;
  isSuspended: boolean;

  updatedAt: string;
}

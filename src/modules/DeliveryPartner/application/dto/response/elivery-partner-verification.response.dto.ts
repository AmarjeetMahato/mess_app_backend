export interface DeliveryPartnerVerificationResponseDTO {
  id: string;

  isVerified: boolean;

  verifiedBy?: string;
  verifiedAt?: string;

  rejectionReason?: string;

  updatedAt: string;
}

export interface DeliveryPartnerSuspensionResponseDTO {
  id: string;

  isSuspended: boolean;

  suspendedBy?: string;
  suspendedAt?: string;

  suspensionReason?: string;

  updatedAt: string;
}

export interface DeliveryPartnerReactivationResponseDTO {
  id: string;

  isSuspended: false;

  reactivatedAt: string;
  reactivatedBy: string;

  updatedAt: string;
}

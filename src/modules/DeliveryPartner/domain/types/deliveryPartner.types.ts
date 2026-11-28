import type { Types } from "mongoose";

export interface DeliveryPartnerAuditFields {
  createdBy?: Types.ObjectId | string | null;
  updatedBy?: Types.ObjectId | string | null;

  verifiedBy?: Types.ObjectId | string | null;
  verifiedAt?: Date | null;

  rejectionReason?: string | null;

  isSuspended?: boolean;
  suspendedBy?: Types.ObjectId | string | null;
  suspendedAt?: Date | null;
  suspensionReason?: string | null;
}

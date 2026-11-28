// ==========================================
// POPULATED USER TYPE
// ==========================================

import type { Types } from "mongoose";
import type { IDeliveryPartner } from "../persistence/deliveryPatner.interface.js";

export interface PopulatedDeliveryPartnerUser {
  _id: Types.ObjectId | string;
  name: string;
  profileImage?: string;
}

// ==========================================
// AUDIT FIELDS
// ==========================================

export type DeliveryPartnerAuditDocument = IDeliveryPartner & {
  createdBy?: Types.ObjectId | null;
  updatedBy?: Types.ObjectId | null;

  verifiedBy?: Types.ObjectId | null;
  verifiedAt?: Date | null;

  rejectionReason?: string | null;

  isSuspended?: boolean;
  suspendedBy?: Types.ObjectId | null;
  suspendedAt?: Date | null;
  suspensionReason?: string | null;
};

// ==========================================
// POPULATED LIST ITEM
// ==========================================

export interface DeliveryPartnerWithUser {
  partner: IDeliveryPartner;
  user: PopulatedDeliveryPartnerUser;
}

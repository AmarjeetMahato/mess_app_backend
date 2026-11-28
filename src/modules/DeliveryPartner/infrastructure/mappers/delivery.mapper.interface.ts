// ==========================================
// POPULATED USER TYPE
// ==========================================

import type { Types } from "mongoose";
import type { IDeliveryPartner } from "../persistence/deliveryPatner.interface.js";
import type { DeliveryPartnerAuditFields } from "../../domain/types/deliveryPartner.types.js";
import type { DeliveryPartnerEntity } from "../../domain/entity/deliveryPatner.entity.js";

export interface PopulatedDeliveryPartnerUser {
  _id: Types.ObjectId | string;
  name: string;
  profileImage?: string;
}

// ==========================================
// AUDIT FIELDS
// ==========================================

export type DeliveryPartnerAuditDocument = IDeliveryPartner &
  DeliveryPartnerAuditFields;

export type DeliveryPartnerAudit = {
  createdBy?: Types.ObjectId | string | null;
  updatedBy?: Types.ObjectId | string | null;

  verifiedBy?: Types.ObjectId | string | null;
  verifiedAt?: Date | null;

  rejectionReason?: string | null;

  isSuspended?: boolean;
  suspendedBy?: Types.ObjectId | string | null;
  suspendedAt?: Date | null;
  suspensionReason?: string | null;
};

// ==========================================
// POPULATED LIST ITEM
// ==========================================

export interface DeliveryPartnerWithUser {
  partner: DeliveryPartnerEntity;
  user: PopulatedDeliveryPartnerUser;
}

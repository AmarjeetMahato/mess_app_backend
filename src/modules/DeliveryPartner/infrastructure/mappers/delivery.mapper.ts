import { Types } from "mongoose";
import type { DeliveryPartnerAdminResponseDTO } from "../../application/dto/response/delivery-partner-admin.response.dto.js";
import type { DeliveryPartnerLocationResponseDTO } from "../../application/dto/response/delivery-partner-location.response.dto.js";
import type {
  PaginationResponseDTO,
  AdminDeliveryPartnerListResponseDTO,
  AvailableDeliveryPartnerListResponseDTO,
} from "../../application/dto/response/delivery-partner-query.response.dto.js";
import type {
  DeliveryPartnerOnlineStatusResponseDTO,
  DeliveryPartnerAvailabilityResponseDTO,
  DeliveryPartnerOperationalStatusResponseDTO,
} from "../../application/dto/response/delivery-partner-status.response.dto.js";
import type { DeliveryPartnerResponseDTO } from "../../application/dto/response/delivery-partner.response.dto.js";
import type {
  DeliveryPartnerVerificationResponseDTO,
  DeliveryPartnerSuspensionResponseDTO,
  DeliveryPartnerReactivationResponseDTO,
} from "../../application/dto/response/elivery-partner-verification.response.dto.js";
import { DeliveryPartnerEntity } from "../../domain/deliveryPatner.entity.js";
import type { IDeliveryPartner } from "../persistence/deliveryPatner.interface.js";
import type { DeliveryPartnerUserResponseDTO } from "../../application/dto/response/delivery-partner-user.response.dto.js";

// ==========================================
// POPULATED USER TYPE
// ==========================================

interface PopulatedDeliveryPartnerUser {
  _id: Types.ObjectId | string;
  name: string;
  profileImage?: string;
}

// ==========================================
// AUDIT FIELDS
// ==========================================

type DeliveryPartnerAuditDocument = IDeliveryPartner & {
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

interface DeliveryPartnerWithUser {
  partner: IDeliveryPartner;
  user: PopulatedDeliveryPartnerUser;
}

export class DeliveryPartnerMapper {
  // ==========================================
  // HELPER METHODS
  // ==========================================

  private static toStringId(
    value: Types.ObjectId | string | null | undefined,
  ): string | null {
    return value ? value.toString() : null;
  }

  private static toISODate(value: Date | null | undefined): string | null {
    return value ? value.toISOString() : null;
  }

  private static getLocation(
    doc: IDeliveryPartner,
  ): { latitude: number; longitude: number } | undefined {
    if (doc.currentLat == null || doc.currentLng == null) {
      return undefined;
    }

    return {
      latitude: doc.currentLat,
      longitude: doc.currentLng,
    };
  }

  private static toUserSummary(user: PopulatedDeliveryPartnerUser) {
    return {
      id: user._id.toString(),
      name: user.name,
      ...(user.profileImage ? { profileImage: user.profileImage } : {}),
    };
  }

  private static getAudit(doc: IDeliveryPartner): DeliveryPartnerAuditDocument {
    return doc as DeliveryPartnerAuditDocument;
  }

  private static getPagination(
    page: number,
    limit: number,
    totalItems: number,
  ): PaginationResponseDTO {
    const totalPages = Math.ceil(totalItems / limit);

    return {
      currentPage: page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }

  // ==========================================
  // DOCUMENT TO ENTITY
  // ==========================================

  static toEntity(doc: IDeliveryPartner): DeliveryPartnerEntity {
    const audit = this.getAudit(doc);

    return new DeliveryPartnerEntity(
      doc._id.toString(),

      doc.userId.toString(),

      doc.vehicleType as DeliveryPartnerEntity["vehicleType"],
      doc.vehicleNumber,
      doc.licenseNumber,

      doc.isOnline,
      doc.isAvailable,

      doc.currentLat ?? null,
      doc.currentLng ?? null,

      doc.totalDeliveries,
      doc.ratingAvg,
      doc.ratingCount,

      doc.isVerified,
      this.toStringId(audit.verifiedBy),
      audit.verifiedAt ?? null,
      audit.rejectionReason ?? null,

      audit.isSuspended ?? false,
      this.toStringId(audit.suspendedBy),
      audit.suspendedAt ?? null,
      audit.suspensionReason ?? null,

      this.toStringId(audit.createdBy),
      this.toStringId(audit.updatedBy),

      doc.createdAt,
      doc.updatedAt,
    );
  }

  // ==========================================
  // ENTITY TO SELF RESPONSE
  // ==========================================

  static toResponse(entity: DeliveryPartnerEntity): DeliveryPartnerResponseDTO {
    return {
      id: entity.id,
      userId: entity.userId,

      vehicleType: entity.vehicleType,
      vehicleNumber: entity.vehicleNumber,
      licenseNumber: entity.licenseNumber,

      isOnline: entity.isOnline,
      isAvailable: entity.isAvailable,

      ...(entity.hasLocation
        ? {
            location: {
              latitude: entity.currentLat!,
              longitude: entity.currentLng!,
            },
          }
        : {}),

      totalDeliveries: entity.totalDeliveries,

      rating: {
        average: entity.ratingAvg,
        count: entity.ratingCount,
      },

      isVerified: entity.isVerified,
      isSuspended: entity.isSuspended,

      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // ENTITY TO CUSTOMER RESPONSE
  // ==========================================

  static toUserResponse(
    entity: DeliveryPartnerEntity,
    user: PopulatedDeliveryPartnerUser,
  ): DeliveryPartnerUserResponseDTO {
    return {
      id: entity.id,

      user: this.toUserSummary(user),

      vehicle: {
        vehicleType: entity.vehicleType,
        vehicleNumber: entity.vehicleNumber,
      },

      ...(entity.hasLocation
        ? {
            location: {
              latitude: entity.currentLat!,
              longitude: entity.currentLng!,
            },
          }
        : {}),

      rating: {
        average: entity.ratingAvg,
        count: entity.ratingCount,
      },

      totalDeliveries: entity.totalDeliveries,
    };
  }

  // ==========================================
  // DOCUMENT TO ADMIN RESPONSE
  // ==========================================

  static toAdminResponse(
    doc: IDeliveryPartner,
    user: PopulatedDeliveryPartnerUser,
  ): DeliveryPartnerAdminResponseDTO {
    const audit = this.getAudit(doc);
    const location = this.getLocation(doc);

    return {
      id: doc._id.toString(),

      user: this.toUserSummary(user),

      vehicleType: doc.vehicleType,
      vehicleNumber: doc.vehicleNumber,
      licenseNumber: doc.licenseNumber,

      isOnline: doc.isOnline,
      isAvailable: doc.isAvailable,

      ...(location ? { location } : {}),

      totalDeliveries: doc.totalDeliveries,

      rating: {
        average: doc.ratingAvg,
        count: doc.ratingCount,
      },

      isVerified: doc.isVerified,

      ...(audit.verifiedBy ? { verifiedBy: audit.verifiedBy.toString() } : {}),

      ...(audit.verifiedAt
        ? { verifiedAt: audit.verifiedAt.toISOString() }
        : {}),

      ...(audit.rejectionReason
        ? { rejectionReason: audit.rejectionReason }
        : {}),

      isSuspended: audit.isSuspended ?? false,

      ...(audit.suspendedBy
        ? { suspendedBy: audit.suspendedBy.toString() }
        : {}),

      ...(audit.suspendedAt
        ? { suspendedAt: audit.suspendedAt.toISOString() }
        : {}),

      ...(audit.suspensionReason
        ? { suspensionReason: audit.suspensionReason }
        : {}),

      ...(audit.createdBy ? { createdBy: audit.createdBy.toString() } : {}),

      ...(audit.updatedBy ? { updatedBy: audit.updatedBy.toString() } : {}),

      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // LOCATION RESPONSE
  // ==========================================

  static toLocationResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerLocationResponseDTO | null {
    if (doc.currentLat == null || doc.currentLng == null) {
      return null;
    }

    return {
      id: doc._id.toString(),
      currentLat: doc.currentLat,
      currentLng: doc.currentLng,
      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // ONLINE STATUS RESPONSE
  // ==========================================

  static toOnlineStatusResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerOnlineStatusResponseDTO {
    return {
      id: doc._id.toString(),
      isOnline: doc.isOnline,
      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // AVAILABILITY RESPONSE
  // ==========================================

  static toAvailabilityResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerAvailabilityResponseDTO {
    return {
      id: doc._id.toString(),
      isAvailable: doc.isAvailable,
      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // OPERATIONAL STATUS RESPONSE
  // ==========================================

  static toOperationalStatusResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerOperationalStatusResponseDTO {
    const audit = this.getAudit(doc);

    return {
      id: doc._id.toString(),

      isOnline: doc.isOnline,
      isAvailable: doc.isAvailable,

      isVerified: doc.isVerified,
      isSuspended: audit.isSuspended ?? false,

      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // VERIFICATION RESPONSE
  // ==========================================

  static toVerificationResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerVerificationResponseDTO {
    const audit = this.getAudit(doc);

    return {
      id: doc._id.toString(),

      isVerified: doc.isVerified,

      ...(audit.verifiedBy ? { verifiedBy: audit.verifiedBy.toString() } : {}),

      ...(audit.verifiedAt
        ? { verifiedAt: audit.verifiedAt.toISOString() }
        : {}),

      ...(audit.rejectionReason
        ? { rejectionReason: audit.rejectionReason }
        : {}),

      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // SUSPENSION RESPONSE
  // ==========================================

  static toSuspensionResponse(
    doc: IDeliveryPartner,
  ): DeliveryPartnerSuspensionResponseDTO {
    const audit = this.getAudit(doc);

    return {
      id: doc._id.toString(),

      isSuspended: audit.isSuspended ?? false,

      ...(audit.suspendedBy
        ? { suspendedBy: audit.suspendedBy.toString() }
        : {}),

      ...(audit.suspendedAt
        ? { suspendedAt: audit.suspendedAt.toISOString() }
        : {}),

      ...(audit.suspensionReason
        ? { suspensionReason: audit.suspensionReason }
        : {}),

      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // REACTIVATION RESPONSE
  // ==========================================

  static toReactivationResponse(
    doc: IDeliveryPartner,
    reactivatedBy: string,
  ): DeliveryPartnerReactivationResponseDTO {
    return {
      id: doc._id.toString(),

      isSuspended: false,

      reactivatedAt: doc.updatedAt.toISOString(),
      reactivatedBy,

      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  // ==========================================
  // ADMIN PAGINATION RESPONSE
  // ==========================================

  static toAdminListResponse(
    data: DeliveryPartnerWithUser[],
    totalItems: number,
    page: number,
    limit: number,
  ): AdminDeliveryPartnerListResponseDTO {
    return {
      items: data.map(({ partner, user }) =>
        this.toAdminResponse(partner, user),
      ),

      pagination: this.getPagination(page, limit, totalItems),
    };
  }

  // ==========================================
  // AVAILABLE PARTNERS PAGINATION RESPONSE
  // ==========================================

  static toAvailablePartnersResponse(
    data: Array<{
      partner: IDeliveryPartner;
      user: PopulatedDeliveryPartnerUser;
    }>,
    totalItems: number,
    page: number,
    limit: number,
  ): AvailableDeliveryPartnerListResponseDTO {
    return {
      items: data.map(({ partner, user }) =>
        this.toUserResponse(this.toEntity(partner), user),
      ),

      pagination: this.getPagination(page, limit, totalItems),
    };
  }
}

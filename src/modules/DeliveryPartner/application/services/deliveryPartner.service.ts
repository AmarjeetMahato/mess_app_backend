import { inject, injectable } from "tsyringe";
import type { IDeliveryPartnerService } from "../interfaces/service/deliveryPatner.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryPartnerRepository } from "../interfaces/repository/deliveryPatner.response.interface.js";
import type {
  VerifyDeliveryPartnerDTO,
  RejectDeliveryPartnerDTO,
} from "../dto/request/delivery-partner-admin.dto.js";
import type {
  CreateDeliveryPartnerDTO,
  SuspendDeliveryPartnerDTO,
  ReactivateDeliveryPartnerDTO,
} from "../dto/request/delivery-partner-create.dto.js";
import type { UpdateDeliveryPartnerLocationDTO } from "../dto/request/delivery-partner-location.dto.js";
import type {
  DeliveryPartnerQueryDTO,
  AvailableDeliveryPartnersQueryDTO,
} from "../dto/request/delivery-partner-query.dto.js";
import type {
  UpdateDeliveryPartnerOnlineStatusDTO,
  UpdateDeliveryPartnerAvailabilityDTO,
} from "../dto/request/delivery-partner-status.dto.js";
import type { UpdateDeliveryPartnerDTO } from "../dto/request/delivery-partner-update.dto.js";
import type { DeliveryPartnerParamsDTO } from "../dto/request/delivery-patner-params.dto.js";
import type { DeliveryPartnerAdminResponseDTO } from "../dto/response/delivery-partner-admin.response.dto.js";
import type { DeliveryPartnerLocationResponseDTO } from "../dto/response/delivery-partner-location.response.dto.js";
import type {
  AdminDeliveryPartnerListResponseDTO,
  AvailableDeliveryPartnerListResponseDTO,
} from "../dto/response/delivery-partner-query.response.dto.js";
import type {
  DeliveryPartnerOnlineStatusResponseDTO,
  DeliveryPartnerAvailabilityResponseDTO,
  DeliveryPartnerOperationalStatusResponseDTO,
} from "../dto/response/delivery-partner-status.response.dto.js";
import type { DeliveryPartnerUserResponseDTO } from "../dto/response/delivery-partner-user.response.dto.js";
import type { DeliveryPartnerResponseDTO } from "../dto/response/delivery-partner.response.dto.js";
import type {
  DeliveryPartnerVerificationResponseDTO,
  DeliveryPartnerSuspensionResponseDTO,
  DeliveryPartnerReactivationResponseDTO,
} from "../dto/response/elivery-partner-verification.response.dto.js";
import { Types } from "mongoose";
import {
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from "../../../../shared/exceptions/index.js";
import type { DeliveryPartnerEntity } from "../../domain/entity/deliveryPatner.entity.js";
import { DeliveryPartnerMapper } from "../../infrastructure/mappers/delivery.mapper.js";

@injectable()
export class DeliveryPartnerService implements IDeliveryPartnerService {
  constructor(
    @inject(TOKENS.DELIVERY_PARTNER_REPOSITORY)
    private readonly deliveryPartnerRepository: IDeliveryPartnerRepository,
  ) {}
  updateMyLocation(
    userId: string,
    data: UpdateDeliveryPartnerLocationDTO,
  ): Promise<DeliveryPartnerLocationResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getDeliveryPartnerLocation(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerLocationResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getDeliveryPartnerForCustomer(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerUserResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getDeliveryPartnerById(
    params: DeliveryPartnerParamsDTO,
  ): Promise<DeliveryPartnerAdminResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getAllDeliveryPartners(
    query: DeliveryPartnerQueryDTO,
  ): Promise<AdminDeliveryPartnerListResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getAvailableDeliveryPartners(
    query: AvailableDeliveryPartnersQueryDTO,
  ): Promise<AvailableDeliveryPartnerListResponseDTO> {
    throw new Error("Method not implemented.");
  }

  // ==========================================
  // PRIVATE HELPERS
  // ==========================================

  private ensureValidObjectId(id: string, fieldName: string): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ${fieldName}.`);
    }
  }

  private async getExistingPartnerById(
    deliveryPartnerId: string,
  ): Promise<DeliveryPartnerEntity> {
    this.ensureValidObjectId(deliveryPartnerId, "delivery partner ID");

    const partner =
      await this.deliveryPartnerRepository.findById(deliveryPartnerId);

    if (!partner) {
      throw new NotFoundException("Delivery partner not found.");
    }

    return partner;
  }

  private async getExistingPartnerByUserId(
    userId: string,
  ): Promise<DeliveryPartnerEntity> {
    this.ensureValidObjectId(userId, "user ID");

    const partner = await this.deliveryPartnerRepository.findByUserId(userId);

    if (!partner) {
      throw new NotFoundException("Delivery partner profile not found.");
    }

    return partner;
  }

  private ensureNotSuspended(partner: DeliveryPartnerEntity): void {
    if (partner.isSuspended) {
      throw new ForbiddenException(
        "Your delivery partner account is suspended.",
      );
    }
  }

  private ensureVerified(partner: DeliveryPartnerEntity): void {
    if (!partner.isVerified) {
      throw new ForbiddenException(
        "Your delivery partner account is not verified yet.",
      );
    }
  }

  private ensureOnline(partner: DeliveryPartnerEntity): void {
    if (!partner.isOnline) {
      throw new BadRequestException(
        "You must be online to perform this operation.",
      );
    }
  }

  private ensureAvailable(partner: DeliveryPartnerEntity): void {
    if (!partner.isAvailable) {
      throw new BadRequestException(
        "Delivery partner is currently unavailable.",
      );
    }
  }

  // ==========================================
  // CREATE DELIVERY PARTNER
  // ==========================================

  async createDeliveryPartner(
    userId: string,
    data: CreateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerResponseDTO> {
    this.ensureValidObjectId(userId, "user ID");

    const existingPartner =
      await this.deliveryPartnerRepository.findByUserId(userId);

    if (existingPartner) {
      throw new BadRequestException(
        "Delivery partner profile already exists for this user.",
      );
    }

    const vehicleExists =
      await this.deliveryPartnerRepository.existsByVehicleNumber(
        data.vehicleNumber,
      );

    if (vehicleExists) {
      throw new BadRequestException("Vehicle number is already registered.");
    }

    const licenseExists =
      await this.deliveryPartnerRepository.existsByLicenseNumber(
        data.licenseNumber,
      );

    if (licenseExists) {
      throw new BadRequestException("License number is already registered.");
    }

    const partner = await this.deliveryPartnerRepository.create({
      ...data,
      userId,
    });

    return DeliveryPartnerMapper.toResponse(partner);
  }

  // ==========================================
  // GET MY PROFILE
  // ==========================================

  async getMyDeliveryPartner(
    userId: string,
  ): Promise<DeliveryPartnerResponseDTO> {
    const partner = await this.getExistingPartnerByUserId(userId);

    return DeliveryPartnerMapper.toResponse(partner);
  }

  // ==========================================
  // UPDATE MY PROFILE
  // ==========================================

  async updateMyDeliveryPartner(
    userId: string,
    data: UpdateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerResponseDTO> {
    const partner = await this.getExistingPartnerByUserId(userId);

    this.ensureNotSuspended(partner);

    if (data.vehicleNumber && data.vehicleNumber !== partner.vehicleNumber) {
      const vehicleExists =
        await this.deliveryPartnerRepository.existsByVehicleNumber(
          data.vehicleNumber,
          partner.id,
        );

      if (vehicleExists) {
        throw new BadRequestException("Vehicle number is already registered.");
      }
    }

    if (data.licenseNumber && data.licenseNumber !== partner.licenseNumber) {
      const licenseExists =
        await this.deliveryPartnerRepository.existsByLicenseNumber(
          data.licenseNumber,
          partner.id,
        );

      if (licenseExists) {
        throw new BadRequestException("License number is already registered.");
      }
    }

    const updatedPartner = await this.deliveryPartnerRepository.update(
      partner.id,
      {
        ...(data.vehicleType !== undefined && {
          vehicleType: data.vehicleType,
        }),
        ...(data.vehicleNumber !== undefined && {
          vehicleNumber: data.vehicleNumber,
        }),
        ...(data.licenseNumber !== undefined && {
          licenseNumber: data.licenseNumber,
        }),
        updatedBy: userId,
      },
    );

    if (!updatedPartner) {
      throw new NotFoundException("Delivery partner profile not found.");
    }

    return DeliveryPartnerMapper.toResponse(updatedPartner);
  }

  // ==========================================
  // UPDATE ONLINE STATUS
  // ==========================================

  async updateOnlineStatus(
    userId: string,
    data: UpdateDeliveryPartnerOnlineStatusDTO,
  ): Promise<DeliveryPartnerOnlineStatusResponseDTO> {
    const partner = await this.getExistingPartnerByUserId(userId);

    this.ensureNotSuspended(partner);

    if (data.isOnline) {
      this.ensureVerified(partner);
    }

    const updatedPartner =
      await this.deliveryPartnerRepository.updateOnlineStatus(
        partner.id,
        data.isOnline,
      );

    if (!updatedPartner) {
      throw new BadRequestException(
        "Unable to update delivery partner online status.",
      );
    }

    return DeliveryPartnerMapper.toOnlineStatusResponse(updatedPartner);
  }

  // ==========================================
  // UPDATE AVAILABILITY
  // ==========================================

  async updateAvailability(
    userId: string,
    data: UpdateDeliveryPartnerAvailabilityDTO,
  ): Promise<DeliveryPartnerAvailabilityResponseDTO> {
    const partner = await this.getExistingPartnerByUserId(userId);

    this.ensureNotSuspended(partner);

    if (data.isAvailable) {
      this.ensureVerified(partner);
      this.ensureOnline(partner);
    }

    const updatedPartner =
      await this.deliveryPartnerRepository.updateAvailability(
        partner.id,
        data.isAvailable,
      );

    if (!updatedPartner) {
      throw new BadRequestException(
        "Unable to update delivery partner availability.",
      );
    }

    return DeliveryPartnerMapper.toAvailabilityResponse(updatedPartner);
  }

  // ==========================================
  // GET OPERATIONAL STATUS
  // ==========================================

  async getMyOperationalStatus(
    userId: string,
  ): Promise<DeliveryPartnerOperationalStatusResponseDTO> {
    const partner = await this.getExistingPartnerByUserId(userId);

    return DeliveryPartnerMapper.toOperationalStatusResponse(partner);
  }

  // ==========================================
  // VERIFY DELIVERY PARTNER
  // ==========================================

  async verifyDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    verifiedBy: string,
    _data: VerifyDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerVerificationResponseDTO> {
    this.ensureValidObjectId(verifiedBy, "admin ID");

    const partner = await this.getExistingPartnerById(params.deliveryPartnerId);

    if (partner.isVerified) {
      throw new BadRequestException("Delivery partner is already verified.");
    }

    this.ensureNotSuspended(partner);

    const updatedPartner = await this.deliveryPartnerRepository.verify(
      partner.id,
      verifiedBy,
      new Date(),
    );

    if (!updatedPartner) {
      throw new NotFoundException("Unable to verify delivery partner.");
    }

    return DeliveryPartnerMapper.toVerificationResponse(updatedPartner);
  }

  // ==========================================
  // REJECT DELIVERY PARTNER
  // ==========================================

  async rejectDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    rejectedBy: string,
    data: RejectDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerVerificationResponseDTO> {
    this.ensureValidObjectId(rejectedBy, "admin ID");

    const partner = await this.getExistingPartnerById(params.deliveryPartnerId);

    if (partner.isVerified) {
      throw new BadRequestException(
        "A verified delivery partner cannot be rejected. Revoke verification first.",
      );
    }

    const updatedPartner = await this.deliveryPartnerRepository.reject(
      partner.id,
      data.rejectionReason,
      rejectedBy,
    );

    if (!updatedPartner) {
      throw new NotFoundException("Unable to reject delivery partner.");
    }

    return DeliveryPartnerMapper.toVerificationResponse(updatedPartner);
  }

  // ==========================================
  // SUSPEND DELIVERY PARTNER
  // ==========================================

  async suspendDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    suspendedBy: string,
    data: SuspendDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerSuspensionResponseDTO> {
    this.ensureValidObjectId(suspendedBy, "admin ID");

    const partner = await this.getExistingPartnerById(params.deliveryPartnerId);

    if (partner.isSuspended) {
      throw new BadRequestException("Delivery partner is already suspended.");
    }

    const updatedPartner = await this.deliveryPartnerRepository.suspend(
      partner.id,
      suspendedBy,
      data.suspensionReason,
      new Date(),
    );

    if (!updatedPartner) {
      throw new NotFoundException("Unable to suspend delivery partner.");
    }

    return DeliveryPartnerMapper.toSuspensionResponse(updatedPartner);
  }

  // ==========================================
  // REACTIVATE DELIVERY PARTNER
  // ==========================================

  async reactivateDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    reactivatedBy: string,
    _data: ReactivateDeliveryPartnerDTO,
  ): Promise<DeliveryPartnerReactivationResponseDTO> {
    this.ensureValidObjectId(reactivatedBy, "admin ID");

    const partner = await this.getExistingPartnerById(params.deliveryPartnerId);

    if (!partner.isSuspended) {
      throw new BadRequestException("Delivery partner is not suspended.");
    }

    const updatedPartner = await this.deliveryPartnerRepository.reactivate(
      partner.id,
      reactivatedBy,
    );

    if (!updatedPartner) {
      throw new NotFoundException("Unable to reactivate delivery partner.");
    }

    return DeliveryPartnerMapper.toReactivationResponse(
      updatedPartner,
      reactivatedBy,
    );
  }

  // ==========================================
  // INCREMENT TOTAL DELIVERIES
  // ==========================================

  async incrementTotalDeliveries(deliveryPartnerId: string): Promise<void> {
    const partner = await this.getExistingPartnerById(deliveryPartnerId);

    const updatedPartner =
      await this.deliveryPartnerRepository.incrementTotalDeliveries(partner.id);

    if (!updatedPartner) {
      throw new NotFoundException("Unable to update delivery statistics.");
    }
  }

  // ==========================================
  // UPDATE RATING
  // ==========================================

  async updateRating(deliveryPartnerId: string, rating: number): Promise<void> {
    this.ensureValidObjectId(deliveryPartnerId, "delivery partner ID");

    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      throw new BadRequestException("Rating must be between 1 and 5.");
    }

    await this.getExistingPartnerById(deliveryPartnerId);

    const updatedPartner = await this.deliveryPartnerRepository.updateRating(
      deliveryPartnerId,
      rating,
    );

    if (!updatedPartner) {
      throw new NotFoundException("Unable to update delivery partner rating.");
    }
  }

  // ==========================================
  // DELETE DELIVERY PARTNER
  // ==========================================

  async deleteDeliveryPartner(
    params: DeliveryPartnerParamsDTO,
    deletedBy: string,
  ): Promise<void> {
    this.ensureValidObjectId(deletedBy, "admin ID");

    const partner = await this.getExistingPartnerById(params.deliveryPartnerId);

    if (partner.isOnline) {
      throw new BadRequestException(
        "An online delivery partner cannot be deleted.",
      );
    }

    if (partner.isAvailable) {
      throw new BadRequestException(
        "An available delivery partner cannot be deleted.",
      );
    }

    const deleted = await this.deliveryPartnerRepository.delete(partner.id);

    if (!deleted) {
      throw new NotFoundException("Unable to delete delivery partner.");
    }
  }
}

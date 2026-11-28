import { inject, injectable } from "tsyringe";
import type { IDeliveryZoneService } from "../interfaces/services/delivery-zone.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryZoneRepository } from "../interfaces/repository/delivery-zone.repository.interface.js";
import { DeliveryZoneEntity } from "../../domain/entities/delivery-zone.entity.js";
import type { DeliveryZoneParamsDTO } from "../dto/requests/delievery-zone-params.dto.js";
import type {
  CreateDeliveryZoneDTO,
  DeliveryZoneLookupDTO,
  DeliveryZoneStatusDTO,
} from "../dto/requests/delivery-zone-create.dto.js";
import type { DeliveryZoneQueryDTO } from "../dto/requests/delivery-zone-query.dto.js";
import type { UpdateDeliveryZoneDTO } from "../dto/requests/delivery-zone-update.dto.js";
import type { DeliveryZoneAdminResponseDTO } from "../dto/responses/delivery-zone-admin-response.dto.js";
import type {
  DeliveryZoneListResponseDTO,
  DeliveryZoneResponseDTO,
  DeliveryZoneAvailabilityResponseDTO,
} from "../dto/responses/delivery-zone-response.dto.js";
import { Types } from "mongoose";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "../../../../shared/exceptions/index.js";
import type { DeliveryZoneEntityProps } from "../../domain/entities/delivery-zone.interface.js";
import { DeliveryZoneResponseMapper } from "../../infrastructure/mappers/delivery-zone-response.mapper.js";
import type { DeliveryZoneRepositoryQuery } from "../../domain/types/delivery-zone.types.js";

@injectable()
export class DeliveryZoneService implements IDeliveryZoneService {
  constructor(
    @inject(TOKENS.DELIVERY_ZONE_REPOSITORY)
    private readonly deliveryZoneRepository: IDeliveryZoneRepository,
  ) {}

  // ==========================================
  // RESOLVE ZONE
  // ==========================================

  async resolveZone(input: {
    postalCode: string;
    latitude?: number;
    longitude?: number;
  }): Promise<DeliveryZoneEntity | null> {
    const { postalCode, latitude, longitude } = input;

    if ((latitude === undefined) !== (longitude === undefined)) {
      throw new BadRequestException(
        "Both latitude and longitude must be provided together.",
      );
    }

    // Prefer geographical lookup when coordinates are available.
    if (latitude !== undefined && longitude !== undefined) {
      const zone = await this.deliveryZoneRepository.findByCoordinates(
        longitude,
        latitude,
      );

      if (zone) {
        return zone;
      }
    }

    // Fall back to postal-code lookup.
    if (postalCode) {
      return this.deliveryZoneRepository.findByPostalCode(postalCode);
    }

    return null;
  }

  // ==========================================
  // CREATE DELIVERY ZONE
  // ==========================================

  async createDeliveryZone(
    createdBy: string,
    data: CreateDeliveryZoneDTO,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(createdBy, "User ID");

    const existingZone = await this.deliveryZoneRepository.existsByCode(
      data.code,
    );

    if (existingZone) {
      throw new ConflictException(
        "A delivery zone with this code already exists.",
      );
    }

    const now = new Date();

    const entity = new DeliveryZoneEntity({
      id: new Types.ObjectId().toString(),
      code: data.code,
      name: data.name,
      description: data.description,
      city: data.city,
      state: data.state,
      country: data.country,
      postalCodes: [...data.postalCodes],
      boundary: data.boundary,
      deliveryFee: data.deliveryFee,
      freeDeliveryAbove: data.freeDeliveryAbove,
      minimumOrderAmount: data.minimumOrderAmount,
      estimatedDeliveryMinutes: data.estimatedDeliveryMinutes,
      priority: data.priority,
      isActive: true,
      isDeleted: false,
      createdBy,
      updatedBy: null,
      deletedBy: null,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    });

    const createdZone = await this.deliveryZoneRepository.create(entity);

    return DeliveryZoneResponseMapper.toAdminResponse(createdZone);
  }

  // ==========================================
  // GET DELIVERY ZONE BY ID
  // ==========================================

  async getDeliveryZoneById(
    params: DeliveryZoneParamsDTO,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(params.deliveryZoneId, "Delivery zone ID");

    const zone = await this.deliveryZoneRepository.findById(
      params.deliveryZoneId,
    );

    if (!zone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(zone);
  }

  // ==========================================
  // GET DELIVERY ZONE BY CODE
  // ==========================================

  async getDeliveryZoneByCode(
    code: string,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    if (!code?.trim()) {
      throw new BadRequestException("Delivery zone code is required.");
    }

    const zone = await this.deliveryZoneRepository.findByCode(
      code.trim().toUpperCase(),
    );

    if (!zone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(zone);
  }

  // ==========================================
  // GET ALL DELIVERY ZONES (ADMIN)
  // ==========================================

  async getAllDeliveryZones(
    query: DeliveryZoneQueryDTO,
  ): Promise<DeliveryZoneListResponseDTO> {
    const repositoryQuery: DeliveryZoneRepositoryQuery = {
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,

      ...(query.search !== undefined && {
        search: query.search,
      }),
      ...(query.city !== undefined && {
        city: query.city,
      }),
      ...(query.state !== undefined && {
        state: query.state,
      }),
      ...(query.country !== undefined && {
        country: query.country,
      }),
      ...(query.postalCode !== undefined && {
        postalCode: query.postalCode,
      }),
      ...(query.isActive !== undefined && {
        isActive: query.isActive,
      }),
      ...(query.isDeleted !== undefined && {
        isDeleted: query.isDeleted,
      }),
    };

    const { items, totalItems } =
      await this.deliveryZoneRepository.findAll(repositoryQuery);

    const totalPages = Math.ceil(totalItems / query.limit);

    const pagination = {
      currentPage: query.page,
      limit: query.limit,
      totalItems,
      totalPages,
      hasNextPage: query.page < totalPages,
      hasPreviousPage: query.page > 1,
    };

    return DeliveryZoneResponseMapper.toAdminListResponse(items, pagination);
  }
  // ==========================================
  // GET ACTIVE DELIVERY ZONES (CUSTOMER)
  // ==========================================

  async getActiveDeliveryZones(): Promise<DeliveryZoneResponseDTO[]> {
    const zones = await this.deliveryZoneRepository.findAllActive();

    return DeliveryZoneResponseMapper.toCustomerResponseList(zones);
  }

  // ==========================================
  // CHECK DELIVERY AVAILABILITY
  // ==========================================

  async checkDeliveryAvailability(
    data: DeliveryZoneLookupDTO,
  ): Promise<DeliveryZoneAvailabilityResponseDTO> {
    let zone: DeliveryZoneEntity | null = null;

    if ("latitude" in data && "longitude" in data) {
      zone = await this.deliveryZoneRepository.findByCoordinates(
        data.longitude,
        data.latitude,
      );
    } else if ("postalCode" in data) {
      zone = await this.deliveryZoneRepository.findByPostalCode(
        data.postalCode,
      );
    }

    return {
      isServiceable: zone !== null,
      zone: zone ? DeliveryZoneResponseMapper.toCustomerResponse(zone) : null,
    };
  }

  // ==========================================
  // UPDATE DELIVERY ZONE
  // ==========================================

  async updateDeliveryZone(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
    data: UpdateDeliveryZoneDTO,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(params.deliveryZoneId, "Delivery zone ID");

    this.ensureValidObjectId(updatedBy, "User ID");

    const existingZone = await this.deliveryZoneRepository.findById(
      params.deliveryZoneId,
    );

    if (!existingZone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    if (data.code !== undefined) {
      const codeExists = await this.deliveryZoneRepository.existsByCode(
        data.code,
        params.deliveryZoneId,
      );

      if (codeExists) {
        throw new ConflictException(
          "Another delivery zone already uses this code.",
        );
      }
    }

    const updateData: Partial<
      Omit<
        DeliveryZoneEntityProps,
        "id" | "createdAt" | "updatedAt" | "createdBy"
      >
    > = {
      ...(data.code !== undefined && { code: data.code }),
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && {
        description: data.description,
      }),
      ...(data.city !== undefined && { city: data.city }),
      ...(data.state !== undefined && { state: data.state }),
      ...(data.country !== undefined && { country: data.country }),
      ...(data.postalCodes !== undefined && {
        postalCodes: [...data.postalCodes],
      }),
      ...(data.boundary !== undefined && {
        boundary: data.boundary,
      }),
      ...(data.deliveryFee !== undefined && {
        deliveryFee: data.deliveryFee,
      }),
      ...(data.freeDeliveryAbove !== undefined && {
        freeDeliveryAbove: data.freeDeliveryAbove,
      }),
      ...(data.minimumOrderAmount !== undefined && {
        minimumOrderAmount: data.minimumOrderAmount,
      }),
      ...(data.estimatedDeliveryMinutes !== undefined && {
        estimatedDeliveryMinutes: data.estimatedDeliveryMinutes,
      }),
      ...(data.priority !== undefined && {
        priority: data.priority,
      }),
      updatedBy,
    };

    const updatedZone = await this.deliveryZoneRepository.update(
      params.deliveryZoneId,
      updateData,
    );

    if (!updatedZone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(updatedZone);
  }

  // ==========================================
  // UPDATE DELIVERY ZONE STATUS
  // ==========================================

  async updateDeliveryZoneStatus(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
    data: DeliveryZoneStatusDTO,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(params.deliveryZoneId, "Delivery zone ID");

    this.ensureValidObjectId(updatedBy, "User ID");

    const updatedZone = await this.deliveryZoneRepository.updateStatus(
      params.deliveryZoneId,
      data.isActive,
      updatedBy,
    );

    if (!updatedZone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(updatedZone);
  }

  // ==========================================
  // SOFT DELETE DELIVERY ZONE
  // ==========================================

  async deleteDeliveryZone(
    params: DeliveryZoneParamsDTO,
    deletedBy: string,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(params.deliveryZoneId, "Delivery zone ID");

    this.ensureValidObjectId(deletedBy, "User ID");

    const deletedZone = await this.deliveryZoneRepository.softDelete(
      params.deliveryZoneId,
      deletedBy,
    );

    if (!deletedZone) {
      throw new NotFoundException("Delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(deletedZone);
  }

  // ==========================================
  // RESTORE DELIVERY ZONE
  // ==========================================

  async restoreDeliveryZone(
    params: DeliveryZoneParamsDTO,
    updatedBy: string,
  ): Promise<DeliveryZoneAdminResponseDTO> {
    this.ensureValidObjectId(params.deliveryZoneId, "Delivery zone ID");

    this.ensureValidObjectId(updatedBy, "User ID");

    const restoredZone = await this.deliveryZoneRepository.restore(
      params.deliveryZoneId,
      updatedBy,
    );

    if (!restoredZone) {
      throw new NotFoundException("Deleted delivery zone not found.");
    }

    return DeliveryZoneResponseMapper.toAdminResponse(restoredZone);
  }

  // ==========================================
  // PRIVATE VALIDATION
  // ==========================================

  private ensureValidObjectId(id: string, fieldName: string): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ${fieldName}.`);
    }
  }
}

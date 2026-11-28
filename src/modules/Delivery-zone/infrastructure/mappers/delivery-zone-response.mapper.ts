import { Types } from "mongoose";
import type { DeliveryZoneAdminResponseDTO } from "../../application/dto/responses/delivery-zone-admin-response.dto.js";
import type {
  DeliveryZoneResponseDTO,
  DeliveryZoneListResponseDTO,
} from "../../application/dto/responses/delivery-zone-response.dto.js";
import { DeliveryZoneEntity } from "../../domain/entities/delivery-zone.entity.js";
import type { UpdateDeliveryZoneDTO } from "../../application/dto/requests/delivery-zone-update.dto.js";
import type { DeliveryZoneUpdateData } from "./delivery-zone.interface.js";

export class DeliveryZoneResponseMapper {
  /**
   * Entity -> Customer Response
   */
  /**
   * Update Request DTO -> Persistence Update Data
   */
  static toUpdateData(
    dto: UpdateDeliveryZoneDTO,
    updatedBy: string,
  ): DeliveryZoneUpdateData {
    return {
      ...(dto.code !== undefined && {
        code: dto.code,
      }),

      ...(dto.name !== undefined && {
        name: dto.name,
      }),

      ...(dto.description !== undefined && {
        description: dto.description,
      }),

      ...(dto.city !== undefined && {
        city: dto.city,
      }),

      ...(dto.state !== undefined && {
        state: dto.state,
      }),

      ...(dto.country !== undefined && {
        country: dto.country,
      }),

      ...(dto.postalCodes !== undefined && {
        postalCodes: [...dto.postalCodes],
      }),

      ...(dto.boundary !== undefined && {
        boundary: dto.boundary,
      }),

      ...(dto.deliveryFee !== undefined && {
        deliveryFee: dto.deliveryFee,
      }),

      ...(dto.freeDeliveryAbove !== undefined && {
        freeDeliveryAbove: dto.freeDeliveryAbove,
      }),

      ...(dto.minimumOrderAmount !== undefined && {
        minimumOrderAmount: dto.minimumOrderAmount,
      }),

      ...(dto.estimatedDeliveryMinutes !== undefined && {
        estimatedDeliveryMinutes: dto.estimatedDeliveryMinutes,
      }),

      ...(dto.priority !== undefined && {
        priority: dto.priority,
      }),

      updatedBy: new Types.ObjectId(updatedBy),
    };
  }

  static toCustomerResponse(
    entity: DeliveryZoneEntity,
  ): DeliveryZoneResponseDTO {
    const props = entity.props;

    return {
      id: entity.id,
      code: props.code,
      name: props.name,
      description: props.description,
      city: props.city,
      state: props.state,
      country: props.country,
      postalCodes: [...props.postalCodes],
      boundary: props.boundary,
      deliveryFee: props.deliveryFee,
      freeDeliveryAbove: props.freeDeliveryAbove,
      minimumOrderAmount: props.minimumOrderAmount,
      estimatedDeliveryMinutes: props.estimatedDeliveryMinutes,
      isActive: props.isActive,
      createdAt: props.createdAt.toISOString(),
      updatedAt: props.updatedAt.toISOString(),
    };
  }

  /**
   * Entity -> Admin Response
   */

  static toAdminResponse(
    entity: DeliveryZoneEntity,
  ): DeliveryZoneAdminResponseDTO {
    const props = entity.props;

    return {
      ...this.toCustomerResponse(entity),

      priority: entity.priority,

      createdBy: entity.createdBy,
      updatedBy: entity.updatedBy,

      deletedBy: entity.deletedBy,
      deletedAt: entity.deletedAt?.toISOString() ?? null,

      isDeleted: entity.isDeleted,
    };
  }

  /**
   * Entity Array -> Customer Response Array
   */
  static toCustomerResponseList(
    entities: DeliveryZoneEntity[],
  ): DeliveryZoneResponseDTO[] {
    return entities.map((entity) => this.toCustomerResponse(entity));
  }

  /**
   * Entity Array -> Admin Response Array
   */
  static toAdminResponseList(
    entities: DeliveryZoneEntity[],
  ): DeliveryZoneAdminResponseDTO[] {
    return entities.map((entity) => this.toAdminResponse(entity));
  }

  /**
   * Admin Entities + Pagination -> List Response
   */
  static toAdminListResponse(
    entities: DeliveryZoneEntity[],
    pagination: DeliveryZoneListResponseDTO["pagination"],
  ): DeliveryZoneListResponseDTO {
    return {
      items: this.toAdminResponseList(entities),
      pagination,
    };
  }
}

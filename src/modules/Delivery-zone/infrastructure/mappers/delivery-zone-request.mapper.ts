import { Types } from "mongoose";
import type {
  CreateDeliveryZoneDTO,
  DeliveryZoneStatusDTO,
} from "../../application/dto/requests/delivery-zone-create.dto.js";
import type { UpdateDeliveryZoneDTO } from "../../application/dto/requests/delivery-zone-update.dto.js";
import type { GeoCoordinates } from "../../domain/entities/delivery-zone.entity.js";
import type { IDeliveryZone } from "../models/delivery-zone.interface.js";
import type {
  DeliveryZoneCreateData,
  DeliveryZoneUpdateData,
} from "./delivery-zone.interface.js";

export class DeliveryZoneRequestMapper {
  /**
   * Create Request DTO -> Persistence Data
   */
  static toCreateData(
    dto: CreateDeliveryZoneDTO,
    createdBy: string,
  ): DeliveryZoneCreateData {
    return {
      code: dto.code,
      name: dto.name,
      description: dto.description,

      city: dto.city,
      state: dto.state,
      country: dto.country,

      postalCodes: [...dto.postalCodes],

      boundary: dto.boundary as GeoCoordinates,

      deliveryFee: dto.deliveryFee,
      freeDeliveryAbove: dto.freeDeliveryAbove,
      minimumOrderAmount: dto.minimumOrderAmount,

      estimatedDeliveryMinutes: dto.estimatedDeliveryMinutes,
      priority: dto.priority,

      createdBy: new Types.ObjectId(createdBy),
    };
  }

  /**
   * Update Request DTO -> Persistence Update Data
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
        boundary: dto.boundary as GeoCoordinates,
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

  /**
   * Status Request DTO -> Persistence Update Data
   */
  static toStatusUpdate(
    dto: DeliveryZoneStatusDTO,
    updatedBy: string,
  ): Pick<IDeliveryZone, "isActive" | "updatedBy"> {
    return {
      isActive: dto.isActive,
      updatedBy: new Types.ObjectId(updatedBy),
    };
  }
}

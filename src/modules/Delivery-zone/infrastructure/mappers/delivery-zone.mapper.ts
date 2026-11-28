import { Types, type HydratedDocument } from "mongoose";
import {
  DeliveryZoneEntity,
  type GeoCoordinates,
} from "../../domain/entities/delivery-zone.entity.js";
import type { IDeliveryZone } from "../models/delivery-zone.interface.js";

export class DeliveryZoneMapper {
  /**
   * MongoDB Document -> DeliveryZoneEntity
   */
  static toEntity(doc: HydratedDocument<IDeliveryZone>): DeliveryZoneEntity {
    return new DeliveryZoneEntity({
      id: doc._id.toString(),

      code: doc.code,
      name: doc.name,
      description: doc.description,

      city: doc.city,
      state: doc.state,
      country: doc.country,

      postalCodes: [...doc.postalCodes],

      boundary: doc.boundary as GeoCoordinates,

      deliveryFee: doc.deliveryFee,
      freeDeliveryAbove: doc.freeDeliveryAbove,
      minimumOrderAmount: doc.minimumOrderAmount,

      estimatedDeliveryMinutes: doc.estimatedDeliveryMinutes,
      priority: doc.priority,

      isActive: doc.isActive,
      isDeleted: doc.isDeleted,

      createdBy: doc.createdBy.toString(),
      updatedBy: doc.updatedBy?.toString() ?? null,
      deletedBy: doc.deletedBy?.toString() ?? null,
      deletedAt: doc.deletedAt ?? null,

      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  /**
   * DeliveryZoneEntity -> MongoDB Persistence Data
   */
  static toPersistence(entity: DeliveryZoneEntity): IDeliveryZone {
    const props = entity.props;

    return {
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
      priority: props.priority,

      isActive: props.isActive,

      createdBy: new Types.ObjectId(props.createdBy),
      updatedBy: props.updatedBy ? new Types.ObjectId(props.updatedBy) : null,

      deletedBy: props.deletedBy ? new Types.ObjectId(props.deletedBy) : null,

      deletedAt: props.deletedAt,
      isDeleted: props.isDeleted,

      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }
}

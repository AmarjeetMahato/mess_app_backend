import { Types } from "mongoose";
import { AddressEntity } from "../../domain/entities/address.entity.js";
import type { IAddress } from "../persistence/address.schema.js";
import type { AdminAddressResponse } from "../../application/dto/responses/admin-address.response.js";
import type { UserAddressResponse } from "../../application/dto/responses/user-address.response.js";
import type { AddressEntityProps } from "../../domain/entities/address.entity.interface.js";

export class AddressMapper {
  static toDomain(document: IAddress): AddressEntity {
    const props: AddressEntityProps = {
      id: document._id.toString(),
      userId: document.userId.toString(),

      label: document.label,

      receiverName: document.receiverName,
      receiverPhone: document.receiverPhone,

      addressLine1: document.addressLine1,
      addressLine2: document.addressLine2,
      hostel: document.hostel,
      room: document.room,
      landmark: document.landmark,

      city: document.city,
      state: document.state,
      postalCode: document.postalCode,
      country: document.country,

      ...(document.latitude !== undefined && {
        latitude: document.latitude,
      }),

      ...(document.longitude !== undefined && {
        longitude: document.longitude,
      }),

      zoneCode: document.zoneCode,
      isDefault: document.isDefault,
      isActive: document.isActive,

      deletedAt: document.deletedAt,
      deletedBy: document.userId.toString(),

      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
    };

    return new AddressEntity(props);
  }

  static toPersistence(entity: AddressEntity) {
    return {
      userId: new Types.ObjectId(entity.userId),

      label: entity.label,

      receiverName: entity.receiverName,
      receiverPhone: entity.receiverPhone,

      addressLine1: entity.addressLine1,
      addressLine2: entity.addressLine2,
      hostel: entity.hostel,
      room: entity.room,
      landmark: entity.landmark,

      city: entity.city,
      state: entity.state,
      postalCode: entity.postalCode,
      country: entity.country,

      latitude: entity.latitude,
      longitude: entity.longitude,

      zoneCode: entity.zoneCode,
      isDefault: entity.isDefault,
      isActive: entity.isActive,
    };
  }

  static toUserResponse(entity: AddressEntity): UserAddressResponse {
    return {
      id: entity.id,
      label: entity.label,

      receiverName: entity.receiverName,
      receiverPhone: entity.receiverPhone,

      addressLine1: entity.addressLine1,
      addressLine2: entity.addressLine2,
      hostel: entity.hostel,
      room: entity.room,
      landmark: entity.landmark,

      city: entity.city,
      state: entity.state,
      postalCode: entity.postalCode,
      country: entity.country,

      ...(entity.latitude !== undefined && {
        latitude: entity.latitude,
      }),

      ...(entity.longitude !== undefined && {
        longitude: entity.longitude,
      }),

      isDefault: entity.isDefault,

      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toAdminResponse(entity: AddressEntity): AdminAddressResponse {
    return {
      id: entity.id,
      userId: entity.userId,

      label: entity.label,

      receiverName: entity.receiverName,
      receiverPhone: entity.receiverPhone,

      addressLine1: entity.addressLine1,
      addressLine2: entity.addressLine2,
      hostel: entity.hostel,
      room: entity.room,
      landmark: entity.landmark,

      city: entity.city,
      state: entity.state,
      postalCode: entity.postalCode,
      country: entity.country,

      ...(entity.latitude !== undefined && {
        latitude: entity.latitude,
      }),

      ...(entity.longitude !== undefined && {
        longitude: entity.longitude,
      }),

      zoneCode: entity.zoneCode,

      isDefault: entity.isDefault,
      isActive: entity.isActive,

      deletedAt: entity.deletedAt,
      deletedBy: entity.userId,

      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}

import type { HydratedDocument } from "mongoose";
import { RestaurantEntity } from "../../domain/entites/restauraut.entity.js";
import type { IRestaurant } from "../persistence/restaurant.interface.js";

export class RestaurantMapper {
  static toDomain(document: HydratedDocument<IRestaurant>): RestaurantEntity {
    return new RestaurantEntity({
      id: document._id.toString(),
      name: document.name,
      slug: document.slug,
      description: document.description,
      ownerId: document.ownerId.toString(),
      phone: document.phone,
      address: document.address,
      zoneCodes: [...document.zoneCodes],
      isOpen: document.isOpen,
      isActive: document.isActive,
      openingTime: document.openingTime,
      closingTime: document.closingTime,
      avgPrepMinutes: document.avgPrepMinutes,
      deliveryFee: document.deliveryFee,
      minOrderValue: document.minOrderValue,
      ratingAvg: document.ratingAvg,
      ratingCount: document.ratingCount,
      imageUrl: document.imageUrl,
      isDeleted: document.isDeleted,
      deletedAt: document.deletedAt,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
    });
  }
}

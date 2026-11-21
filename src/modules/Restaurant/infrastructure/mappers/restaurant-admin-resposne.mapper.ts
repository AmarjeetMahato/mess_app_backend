import type {
  RestaurantAdminResponseDTO,
  RestaurantResponseDTO,
} from "../../applications/dtos/response/restaurant-response.dto.js";
import type { RestaurantEntity } from "../../domain/entites/restauraut.entity.js";

export class RestaurantResponseMapper {
  static toResponse(entity: RestaurantEntity): RestaurantAdminResponseDTO {
    return {
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      description: entity.description,
      ownerId: entity.ownerId,
      phone: entity.phone,
      address: entity.address,
      zoneCodes: entity.zoneCodes,
      isOpen: entity.isOpen,
      isActive: entity.isActive,
      openingTime: entity.openingTime,
      closingTime: entity.closingTime,
      avgPrepMinutes: entity.avgPrepMinutes,
      deliveryFee: entity.deliveryFee,
      minOrderValue: entity.minOrderValue,
      ratingAvg: entity.ratingAvg,
      ratingCount: entity.ratingCount,
      imageUrl: entity.imageUrl,
      isDeleted: entity.isDeleted,
      deletedAt: entity.deletedAt!,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toResponseList(entities: RestaurantEntity[]): RestaurantResponseDTO[] {
    return entities.map((entity) => this.toResponse(entity));
  }
}

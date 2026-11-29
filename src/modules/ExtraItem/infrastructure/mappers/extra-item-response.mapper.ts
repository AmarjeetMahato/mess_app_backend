import type {
  ExtraItemResponseDTO,
  ExtraItemAdminResponseDTO,
  ExtraItemListResponseDTO,
  ExtraItemPaginationDTO,
} from "../../application/dtos/response/extra-item.resposne.dto.js";
import type { ExtraItemEntity } from "../../domain/entity/extraItem.entity.js";

export class ExtraItemResponseMapper {
  // CUSTOMER RESPONSE
  static toCustomerResponse(entity: ExtraItemEntity): ExtraItemResponseDTO {
    return {
      id: entity.id,
      name: entity.name,
      price: entity.price,
      imageUrl: entity.imageUrl,
      category: entity.category,
      isActive: entity.isActive,
      stock: entity.stock,
      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
    };
  }

  // ADMIN RESPONSE
  static toAdminResponse(entity: ExtraItemEntity): ExtraItemAdminResponseDTO {
    return {
      ...this.toCustomerResponse(entity),

      restaurantId: entity.restaurantId,

      createdBy: entity.createdBy,
      updatedBy: entity.updatedBy,
      deletedBy: entity.deletedBy,
      deletedAt: entity.deletedAt?.toISOString() ?? null,
      isDeleted: entity.isDeleted,
    };
  }

  // CUSTOMER RESPONSE LIST
  static toCustomerResponseList(
    entities: ExtraItemEntity[],
  ): ExtraItemResponseDTO[] {
    return entities.map((entity) => this.toCustomerResponse(entity));
  }

  // ADMIN RESPONSE LIST
  static toAdminResponseList(
    entities: ExtraItemEntity[],
  ): ExtraItemAdminResponseDTO[] {
    return entities.map((entity) => this.toAdminResponse(entity));
  }

  // PAGINATED ADMIN RESPONSE
  static toAdminListResponse(
    entities: ExtraItemEntity[],
    totalItems: number,
    currentPage: number,
    limit: number,
  ): ExtraItemListResponseDTO {
    const totalPages = Math.ceil(totalItems / limit);

    const pagination: ExtraItemPaginationDTO = {
      currentPage,
      limit,
      totalItems,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    };

    return {
      items: this.toAdminResponseList(entities),
      pagination,
    };
  }
}

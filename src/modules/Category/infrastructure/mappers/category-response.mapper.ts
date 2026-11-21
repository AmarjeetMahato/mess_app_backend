import type {
  AdminCategoryResponseDTO,
  PaginatedAdminCategoryResponseDTO,
} from "../../application/dto/response/category-resoponse-admin.dto.js";
import type {
  CategoryResponseDTO,
  PaginatedCategoryResponseDTO,
} from "../../application/dto/response/category-response.dto.js";
import { CategoryEntity } from "../../domain/entities/category.entity.js";

export class CategoryResponseMapper {
  // Domain entity -> Customer response
  static toUserResponse(category: CategoryEntity): CategoryResponseDTO {
    return {
      id: category.id,
      restaurantId: category.restaurantId,

      name: category.name,
      slug: category.slug,
      description: category.description,
      imageUrl: category.imageUrl,

      sortOrder: category.sortOrder,
      isActive: category.isActive,

      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }

  // Domain entity -> Admin response
  static toAdminResponse(category: CategoryEntity): AdminCategoryResponseDTO {
    return {
      id: category.id,
      restaurantId: category.restaurantId,

      name: category.name,
      slug: category.slug,
      description: category.description,
      imageUrl: category.imageUrl,

      sortOrder: category.sortOrder,
      isActive: category.isActive,

      isDeleted: category.isDeleted,
      deletedAt: category.deletedAt,

      createdBy: category.createdBy,
      updatedBy: category.updatedBy,

      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }

  // Domain entities -> Customer response list
  static toUserResponseList(
    categories: CategoryEntity[],
  ): CategoryResponseDTO[] {
    return categories.map((category) => this.toUserResponse(category));
  }

  // Domain entities -> Admin response list
  static toAdminResponseList(
    categories: CategoryEntity[],
  ): AdminCategoryResponseDTO[] {
    return categories.map((category) => this.toAdminResponse(category));
  }

  // Paginated customer response
  static toPaginatedUserResponse(result: {
    items: CategoryEntity[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }): PaginatedCategoryResponseDTO {
    return {
      items: this.toUserResponseList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }

  // Paginated admin response
  static toPaginatedAdminResponse(result: {
    items: CategoryEntity[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }): PaginatedAdminCategoryResponseDTO {
    return {
      items: this.toAdminResponseList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }
}

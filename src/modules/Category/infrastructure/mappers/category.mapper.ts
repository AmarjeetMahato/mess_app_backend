import { Types } from "mongoose";
import type { CreateCategoryDTO } from "../../application/dto/request/create-category.dto.js";
import type { UpdateCategoryDTO } from "../../application/dto/request/update-category.dto.js";
import { CategoryEntity } from "../../domain/entities/category.entity.js";
import type { ICategory } from "../model/category.interface.js";

export class CategoryMapper {
  // MongoDB document -> Domain entity
  static toDomain(category: ICategory): CategoryEntity {
    return new CategoryEntity({
      id: category._id.toString(),
      restaurantId: category.restaurantId.toString(),

      name: category.name,
      slug: category.slug,
      description: category.description,
      imageUrl: category.imageUrl,

      sortOrder: category.sortOrder,
      isActive: category.isActive,

      isDeleted: category.isDeleted,
      deletedAt: category.deletedAt,

      createdBy: category.createdBy.toString(),
      updatedBy: category.updatedBy?.toString() ?? null,

      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    });
  }

  // Create DTO -> MongoDB persistence data
  static toCreatePersistence(data: CreateCategoryDTO, createdBy: string) {
    return {
      restaurantId: new Types.ObjectId(data.restaurantId),

      name: data.name,
      slug: data.slug,
      description: data.description,
      imageUrl: data.imageUrl,

      sortOrder: data.sortOrder,
      isActive: data.isActive,

      createdBy: new Types.ObjectId(createdBy),
    };
  }

  // Update DTO -> MongoDB update data
  static toUpdatePersistence(data: UpdateCategoryDTO, updatedBy: string) {
    return {
      ...data,
      updatedBy: new Types.ObjectId(updatedBy),
    };
  }

  // MongoDB documents -> Domain entities
  static toDomainList(categories: ICategory[]): CategoryEntity[] {
    return categories.map((category) => this.toDomain(category));
  }
}

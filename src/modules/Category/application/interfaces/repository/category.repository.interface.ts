// --------------------------------------------------
// Repository result types
// --------------------------------------------------

import type { CategoryEntity } from "../../../domain/entities/category.entity.js";
import type { PaginatedCategories } from "../../../domain/types/category.types.js";
import type { CreateCategoryDTO } from "../../dto/request/create-category.dto.js";
import type { CategoryQueryDTO } from "../../dto/request/fetch-category-list.dto.js";
import type { UpdateCategoryDTO } from "../../dto/request/update-category.dto.js";

// --------------------------------------------------
// Repository interface
// --------------------------------------------------

export interface ICategoryRepository {
  // CREATE
  create(data: CreateCategoryPersistenceInput): Promise<CategoryEntity>;

  // READ
  findById(categoryId: string): Promise<CategoryEntity | null>;

  findByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null>;

  findBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<CategoryEntity | null>;

  findByRestaurantId(restaurantId: string): Promise<CategoryEntity[]>;

  findAll(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedCategories>;

  // UPDATE
  updateById(
    categoryId: string,
    data: UpdateCategoryPersistenceInput,
  ): Promise<CategoryEntity | null>;

  updateByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
    data: UpdateCategoryPersistenceInput,
  ): Promise<CategoryEntity | null>;

  // STATUS
  updateActiveStatus(
    categoryId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<CategoryEntity | null>;

  updateActiveStatusByRestaurantId(
    categoryId: string,
    restaurantId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<CategoryEntity | null>;

  // SOFT DELETE
  softDeleteById(
    categoryId: string,
    deletedBy: string,
  ): Promise<CategoryEntity | null>;

  softDeleteByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<CategoryEntity | null>;

  // RESTORE
  restoreById(categoryId: string): Promise<CategoryEntity | null>;

  restoreByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null>;

  // DELETED RECORDS
  findDeletedById(categoryId: string): Promise<CategoryEntity | null>;

  findDeletedByRestaurantId(restaurantId: string): Promise<CategoryEntity[]>;

  findDeletedByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null>;

  // PERMANENT DELETE
  permanentlyDeleteById(categoryId: string): Promise<boolean>;

  permanentlyDeleteByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<boolean>;

  // SLUG VALIDATION
  existsBySlug(restaurantId: string, slug: string): Promise<boolean>;

  existsBySlugExcludingId(
    restaurantId: string,
    slug: string,
    categoryId: string,
  ): Promise<boolean>;
}

// --------------------------------------------------
// Persistence input types
// --------------------------------------------------

export type CreateCategoryPersistenceInput = Omit<
  CreateCategoryDTO,
  "restaurantId"
> & {
  restaurantId: string;
  createdBy: string;
};

export type UpdateCategoryPersistenceInput = UpdateCategoryDTO & {
  updatedBy: string;
};

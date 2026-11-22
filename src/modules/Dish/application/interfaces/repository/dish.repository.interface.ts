import { Types } from "mongoose";
import type { VegType } from "../../../../../shared/enums/comman.js";
import type { DishEntity } from "../../../domain/entity/dish.entity.js";
import type { IDish } from "../../../infrastructure/persistence/dist.interface.js";

// ============================================
// REPOSITORY SUPPORT TYPES
// ============================================

export interface DishPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DishPaginatedResult {
  items: DishEntity[];
  pagination: DishPagination;
}

export interface DishFilter {
  restaurantId: string;

  categoryId?: string;
  search?: string;

  vegType?: VegType;

  isAvailable?: boolean;
  isRecommended?: boolean;

  minPrice?: number;
  maxPrice?: number;

  includeDeleted?: boolean;

  sortBy?: "name" | "price" | "createdAt" | "sortOrder" | "ratingAvg";
  sortOrder?: "asc" | "desc";

  page: number;
  limit: number;
}

export interface DishSortItem {
  dishId: string;
  sortOrder: number;
}

export interface DishRatingUpdate {
  ratingAvg: number;
  ratingCount: number;
}

// ============================================
// CREATE DATA
// ============================================

export type CreateDishData = Omit<IDish, "_id" | "createdAt" | "updatedAt">;

// ============================================
// UPDATE DATA
// ============================================

export type UpdateDishData = Partial<
  Pick<
    IDish,
    | "categoryId"
    | "name"
    | "slug"
    | "description"
    | "price"
    | "mrp"
    | "imageUrl"
    | "images"
    | "vegType"
    | "isVeg"
    | "calories"
    | "protein"
    | "spiceLevel"
    | "prepTimeMinutes"
    | "serves"
    | "ingredients"
    | "allergens"
    | "updatedBy"
  >
>;

// ============================================
// DISH REPOSITORY INTERFACE
// ============================================

export interface IDishRepository {
  // ============================================
  // CREATE
  // ============================================

  create(data: CreateDishData): Promise<DishEntity>;

  // ============================================
  // FIND SINGLE DISH
  // ============================================

  findById(dishId: string, restaurantId: string): Promise<DishEntity | null>;

  findByIdForAdmin(
    dishId: string,
    restaurantId: string,
  ): Promise<DishEntity | null>;

  findBySlug(slug: string, restaurantId: string): Promise<DishEntity | null>;

  findByName(name: string, restaurantId: string): Promise<DishEntity | null>;

  // ============================================
  // EXISTENCE CHECKS
  // ============================================

  existsById(dishId: string, restaurantId: string): Promise<boolean>;

  existsBySlug(
    slug: string,
    restaurantId: string,
    excludeDishId?: string,
  ): Promise<boolean>;

  existsByCategory(categoryId: string, restaurantId: string): Promise<boolean>;

  // ============================================
  // CUSTOMER MENU OPERATIONS
  // ============================================

  findAvailableDishes(restaurantId: string): Promise<DishEntity[]>;

  findAvailableDishesByCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<DishEntity[]>;

  findFeaturedDishes(
    restaurantId: string,
    limit: number,
  ): Promise<DishEntity[]>;

  findPopularDishes(restaurantId: string, limit: number): Promise<DishEntity[]>;

  // ============================================
  // ADMIN DISH OPERATIONS
  // ============================================

  findAllForAdmin(filter: DishFilter): Promise<DishPaginatedResult>;

  findAllByCategoryForAdmin(
    categoryId: string,
    restaurantId: string,
    page: number,
    limit: number,
  ): Promise<DishPaginatedResult>;

  // ============================================
  // UPDATE DISH
  // ============================================

  update(
    dishId: string,
    restaurantId: string,
    data: UpdateDishData,
  ): Promise<DishEntity | null>;

  // ============================================
  // AVAILABILITY
  // ============================================

  updateAvailability(
    dishId: string,
    restaurantId: string,
    isAvailable: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null>;

  // ============================================
  // RECOMMENDATION
  // ============================================

  updateRecommendation(
    dishId: string,
    restaurantId: string,
    isRecommended: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null>;

  // ============================================
  // SORT ORDER
  // ============================================

  updateSortOrder(
    dishId: string,
    restaurantId: string,
    sortOrder: number,
    updatedBy: string,
  ): Promise<DishEntity | null>;

  bulkUpdateSortOrder(
    restaurantId: string,
    items: DishSortItem[],
    updatedBy: string,
  ): Promise<boolean>;

  // ============================================
  // SOFT DELETE
  // ============================================

  softDelete(
    dishId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<boolean>;

  // ============================================
  // RESTORE
  // ============================================

  restore(
    dishId: string,
    restaurantId: string,
    updatedBy: string,
  ): Promise<DishEntity | null>;

  // ============================================
  // ORDER STATISTICS
  // ============================================

  incrementTotalOrdered(
    dishId: string,
    restaurantId: string,
    quantity: number,
  ): Promise<boolean>;

  // ============================================
  // RATING STATISTICS
  // ============================================

  updateRatingStats(
    dishId: string,
    restaurantId: string,
    rating: DishRatingUpdate,
  ): Promise<boolean>;

  // ============================================
  // COUNTS
  // ============================================

  countByRestaurant(
    restaurantId: string,
    includeDeleted?: boolean,
  ): Promise<number>;

  countAvailableByRestaurant(restaurantId: string): Promise<number>;

  countByCategory(
    categoryId: string,
    restaurantId: string,
    includeDeleted?: boolean,
  ): Promise<number>;

  // ============================================
  // DELETE
  // ============================================

  permanentlyDelete(dishId: string, restaurantId: string): Promise<boolean>;
}

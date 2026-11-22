import type { CreateDishDTO } from "../../dtos/request/create-dish.dto.js";
import type {
  DishSlugParamsDTO,
  CategoryDishParamsDTO,
  DishParamsDTO,
} from "../../dtos/request/params.dto.js";
import type { DishQueryDTO } from "../../dtos/request/query-dish.dto.js";
import type {
  UpdateDishDTO,
  UpdateDishAvailabilityDTO,
  UpdateDishRecommendationDTO,
  UpdateDishSortOrderDTO,
} from "../../dtos/request/update-dish.dto.js";
import type {
  AdminDishResponseDTO,
  CustomerDishResponseDTO,
} from "../../dtos/response/dish-response.dto.js";

export interface DishPaginatedResponseDTO<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DishActionResponseDTO {
  success: boolean;
  message: string;
}

export interface IDishService {
  // ==========================================
  // CREATE
  // ==========================================

  createDish(
    restaurantId: string,
    createdBy: string,
    data: CreateDishDTO,
  ): Promise<AdminDishResponseDTO>;

  // ==========================================
  // CUSTOMER QUERIES
  // ==========================================

  getDishById(
    restaurantId: string,
    dishId: string,
  ): Promise<CustomerDishResponseDTO>;

  getDishBySlug(
    restaurantId: string,
    params: DishSlugParamsDTO,
  ): Promise<CustomerDishResponseDTO>;

  getAvailableDishes(restaurantId: string): Promise<CustomerDishResponseDTO[]>;

  getAvailableDishesByCategory(
    restaurantId: string,
    params: CategoryDishParamsDTO,
  ): Promise<CustomerDishResponseDTO[]>;

  getFeaturedDishes(
    restaurantId: string,
    limit?: number,
  ): Promise<CustomerDishResponseDTO[]>;

  getPopularDishes(
    restaurantId: string,
    limit?: number,
  ): Promise<CustomerDishResponseDTO[]>;

  // ==========================================
  // ADMIN QUERIES
  // ==========================================

  getDishByIdForAdmin(params: DishParamsDTO): Promise<AdminDishResponseDTO>;

  getAllDishesForAdmin(
    restaurantId: string,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>>;

  getAllDishesByCategoryForAdmin(
    params: CategoryDishParamsDTO,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>>;

  // ==========================================
  // UPDATE
  // ==========================================

  updateDish(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishDTO,
  ): Promise<AdminDishResponseDTO>;

  updateDishAvailability(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishAvailabilityDTO,
  ): Promise<AdminDishResponseDTO>;

  updateDishRecommendation(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishRecommendationDTO,
  ): Promise<AdminDishResponseDTO>;

  updateDishSortOrder(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishSortOrderDTO,
  ): Promise<AdminDishResponseDTO>;

  // ==========================================
  // BULK OPERATIONS
  // ==========================================

  bulkUpdateDishSortOrder(
    restaurantId: string,
    updatedBy: string,
    items: { dishId: string; sortOrder: number }[],
  ): Promise<DishActionResponseDTO>;

  // ==========================================
  // DELETE / RESTORE
  // ==========================================

  softDeleteDish(
    params: DishParamsDTO,
    deletedBy: string,
  ): Promise<DishActionResponseDTO>;

  restoreDish(
    params: DishParamsDTO,
    updatedBy: string,
  ): Promise<AdminDishResponseDTO>;

  // ==========================================
  // ORDER / RATING OPERATIONS
  // ==========================================

  incrementTotalOrdered(
    restaurantId: string,
    dishId: string,
    quantity: number,
  ): Promise<DishActionResponseDTO>;

  updateRatingStats(
    restaurantId: string,
    dishId: string,
    rating: {
      ratingAvg: number;
      ratingCount: number;
    },
  ): Promise<DishActionResponseDTO>;
}

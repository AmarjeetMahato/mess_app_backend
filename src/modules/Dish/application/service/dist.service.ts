import { inject, injectable } from "tsyringe";
import type {
  DishActionResponseDTO,
  DishPaginatedResponseDTO,
  IDishService,
} from "../interfaces/service/dish.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { DishRepository } from "../../infrastructure/repository/dish.repository.js";
import type { CreateDishDTO } from "../dtos/request/create-dish.dto.js";
import type {
  DishSlugParamsDTO,
  CategoryDishParamsDTO,
  DishParamsDTO,
} from "../dtos/request/params.dto.js";
import type { DishQueryDTO } from "../dtos/request/query-dish.dto.js";
import type {
  UpdateDishDTO,
  UpdateDishAvailabilityDTO,
  UpdateDishRecommendationDTO,
  UpdateDishSortOrderDTO,
  UpdateDishEntityData,
} from "../dtos/request/update-dish.dto.js";
import type {
  AdminDishResponseDTO,
  CustomerDishResponseDTO,
} from "../dtos/response/dish-response.dto.js";
import type { IDishRepository } from "../interfaces/repository/dish.repository.interface.js";
import type { DishEntity } from "../../domain/entity/dish.entity.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../../../shared/exceptions/index.js";
import { DishMapper } from "../../infrastructure/mappers/dish.mapper.js";
import { Types } from "mongoose";
import { DishMapperResponse } from "../../infrastructure/mappers/dish.mapper.resposne.js";

@injectable()
export class DishService implements IDishService {
  constructor(
    @inject(TOKENS.DISH_REPOSITORY)
    private readonly dishRepository: IDishRepository,
  ) {}

  // ==========================================
  // PRIVATE HELPERS
  // ==========================================

  private generateSlug(name: string): string {
    return name
      .trim()
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  private async generateUniqueSlug(
    name: string,
    restaurantId: string,
    excludeDishId?: string,
  ): Promise<string> {
    const baseSlug = this.generateSlug(name);

    if (!baseSlug) {
      throw new BadRequestException("Dish name must contain valid characters");
    }

    let slug = baseSlug;
    let suffix = 1;

    while (
      await this.dishRepository.existsBySlug(slug, restaurantId, excludeDishId)
    ) {
      suffix++;
      slug = `${baseSlug}-${suffix}`;
    }

    return slug;
  }

  private async getExistingDish(
    dishId: string,
    restaurantId: string,
  ): Promise<DishEntity> {
    const dish = await this.dishRepository.findByIdForAdmin(
      dishId,
      restaurantId,
    );

    if (!dish) {
      throw new NotFoundException("Dish not found");
    }

    return dish;
  }

  private ensureValidObjectId(id: string, field: string): void {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid ${field}`);
    }
  }

  private ensureNotDeleted(dish: DishEntity): void {
    if (dish.isDeleted) {
      throw new BadRequestException(
        "This dish has been deleted. Restore it before updating.",
      );
    }
  }

  private toCustomerResponse(dish: DishEntity): CustomerDishResponseDTO {
    return DishMapperResponse.toCustomerResponse(dish);
  }

  private toAdminResponse(dish: DishEntity): AdminDishResponseDTO {
    return DishMapperResponse.toAdminResponse(dish);
  }

  private toCustomerResponses(dishes: DishEntity[]): CustomerDishResponseDTO[] {
    return dishes.map((dish) => this.toCustomerResponse(dish));
  }

  private toAdminResponses(dishes: DishEntity[]): AdminDishResponseDTO[] {
    return dishes.map((dish) => this.toAdminResponse(dish));
  }

  // ==========================================
  // CREATE DISH
  // ==========================================

  async createDish(
    restaurantId: string,
    createdBy: string,
    data: CreateDishDTO,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(createdBy, "user ID");

    const slug = await this.generateUniqueSlug(data.name, restaurantId);

    const entity = DishMapper.createToEntity(data, {
      id: new Types.ObjectId().toString(),
      restaurantId,
      createdBy,
      slug,
    });

    const createdDish = await this.dishRepository.create(
      DishMapper.toPersistence(entity),
    );

    return this.toAdminResponse(createdDish);
  }

  // ==========================================
  // CUSTOMER QUERIES
  // ==========================================

  async getDishById(
    restaurantId: string,
    dishId: string,
  ): Promise<CustomerDishResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(dishId, "dish ID");

    const dish = await this.dishRepository.findById(dishId, restaurantId);

    if (!dish) {
      throw new NotFoundException("Dish not found");
    }

    if (!dish.isAvailable) {
      throw new NotFoundException("Dish is currently unavailable");
    }

    return this.toCustomerResponse(dish);
  }

  async getDishBySlug(
    restaurantId: string,
    params: DishSlugParamsDTO,
  ): Promise<CustomerDishResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    const dish = await this.dishRepository.findBySlug(
      params.slug,
      restaurantId,
    );

    if (!dish || !dish.isAvailable) {
      throw new NotFoundException("Dish not found");
    }

    return this.toCustomerResponse(dish);
  }

  async getAvailableDishes(
    restaurantId: string,
  ): Promise<CustomerDishResponseDTO[]> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    const dishes = await this.dishRepository.findAvailableDishes(restaurantId);

    return this.toCustomerResponses(dishes);
  }

  async getAvailableDishesByCategory(
    restaurantId: string,
    params: CategoryDishParamsDTO,
  ): Promise<CustomerDishResponseDTO[]> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(params.categoryId, "category ID");

    const dishes = await this.dishRepository.findAvailableDishesByCategory(
      params.categoryId,
      restaurantId,
    );

    return this.toCustomerResponses(dishes);
  }

  async getFeaturedDishes(
    restaurantId: string,
    limit = 10,
  ): Promise<CustomerDishResponseDTO[]> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new BadRequestException(
        "Featured dish limit must be between 1 and 100",
      );
    }

    const dishes = await this.dishRepository.findFeaturedDishes(
      restaurantId,
      limit,
    );

    return this.toCustomerResponses(dishes);
  }

  async getPopularDishes(
    restaurantId: string,
    limit = 10,
  ): Promise<CustomerDishResponseDTO[]> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new BadRequestException(
        "Popular dish limit must be between 1 and 100",
      );
    }

    const dishes = await this.dishRepository.findPopularDishes(
      restaurantId,
      limit,
    );

    return this.toCustomerResponses(dishes);
  }

  // ==========================================
  // ADMIN QUERIES
  // ==========================================

  async getDishByIdForAdmin(
    params: DishParamsDTO,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");
    this.ensureValidObjectId(params.dishId, "dish ID");

    const dish = await this.getExistingDish(params.dishId, params.restaurantId);

    return this.toAdminResponse(dish);
  }

  async getAllDishesForAdmin(
    restaurantId: string,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    const result = await this.dishRepository.findAllForAdmin({
      restaurantId,
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,

      ...(query.search !== undefined && {
        search: query.search,
      }),

      ...(query.categoryId !== undefined && {
        categoryId: query.categoryId,
      }),

      ...(query.vegType !== undefined && {
        vegType: query.vegType,
      }),

      ...(query.isAvailable !== undefined && {
        isAvailable: query.isAvailable,
      }),

      ...(query.isRecommended !== undefined && {
        isRecommended: query.isRecommended,
      }),

      ...(query.minPrice !== undefined && {
        minPrice: query.minPrice,
      }),

      ...(query.maxPrice !== undefined && {
        maxPrice: query.maxPrice,
      }),
    });

    return {
      items: this.toAdminResponses(result.items),
      total: result.pagination.total,
      page: result.pagination.page,
      limit: result.pagination.limit,
      totalPages: result.pagination.totalPages,
    };
  }
  async getAllDishesByCategoryForAdmin(
    params: CategoryDishParamsDTO,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");
    this.ensureValidObjectId(params.categoryId, "category ID");

    const result = await this.dishRepository.findAllByCategoryForAdmin(
      params.categoryId,
      params.restaurantId,
      query.page,
      query.limit,
    );

    return {
      items: this.toAdminResponses(result.items),
      total: result.pagination.total,
      page: result.pagination.page,
      limit: result.pagination.limit,
      totalPages: result.pagination.totalPages,
    };
  }

  // ==========================================
  // UPDATE DISH
  // ==========================================

  async updateDish(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishEntityData,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");
    this.ensureValidObjectId(params.dishId, "dish ID");
    this.ensureValidObjectId(updatedBy, "user ID");

    const existingDish = await this.getExistingDish(
      params.dishId,
      params.restaurantId,
    );

    this.ensureNotDeleted(existingDish);

    let slug = existingDish.slug;

    if (data.name && data.name !== existingDish.name) {
      slug = await this.generateUniqueSlug(
        data.name,
        params.restaurantId,
        params.dishId,
      );
    }

    const updatedEntity = DishMapper.updateEntity(
      existingDish,
      {
        ...data,
        slug,
      },
      updatedBy,
    );

    const updatedDish = await this.dishRepository.update(
      params.dishId,
      params.restaurantId,
      DishMapper.toPersistence(updatedEntity),
    );

    if (!updatedDish) {
      throw new NotFoundException("Dish not found");
    }

    return this.toAdminResponse(updatedDish);
  }

  async updateDishAvailability(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishAvailabilityDTO,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(updatedBy, "user ID");

    const dish = await this.getExistingDish(params.dishId, params.restaurantId);

    this.ensureNotDeleted(dish);

    const updatedDish = await this.dishRepository.updateAvailability(
      params.dishId,
      params.restaurantId,
      data.isAvailable,
      updatedBy,
    );

    if (!updatedDish) {
      throw new NotFoundException("Dish  not found");
    }

    return this.toAdminResponse(updatedDish);
  }

  async updateDishRecommendation(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishRecommendationDTO,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(updatedBy, "user ID");

    const dish = await this.getExistingDish(params.dishId, params.restaurantId);

    this.ensureNotDeleted(dish);

    const updatedDish = await this.dishRepository.updateRecommendation(
      params.dishId,
      params.restaurantId,
      data.isRecommended,
      updatedBy,
    );

    if (!updatedDish) {
      throw new NotFoundException("Dish not found");
    }

    return this.toAdminResponse(updatedDish);
  }

  async updateDishSortOrder(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishSortOrderDTO,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(updatedBy, "user ID");

    const dish = await this.getExistingDish(params.dishId, params.restaurantId);

    this.ensureNotDeleted(dish);

    const updatedDish = await this.dishRepository.updateSortOrder(
      params.dishId,
      params.restaurantId,
      data.sortOrder,
      updatedBy,
    );

    if (!updatedDish) {
      throw new NotFoundException("Dish not found");
    }

    return this.toAdminResponse(updatedDish);
  }

  // ==========================================
  // BULK SORT ORDER
  // ==========================================

  async bulkUpdateDishSortOrder(
    restaurantId: string,
    updatedBy: string,
    items: { dishId: string; sortOrder: number }[],
  ): Promise<DishActionResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(updatedBy, "user ID");

    if (items.length === 0) {
      throw new BadRequestException("At least one dish is required");
    }

    if (items.length > 100) {
      throw new BadRequestException(
        "You cannot update more than 100 dishes at once",
      );
    }

    const dishIds = items.map((item) => item.dishId);

    if (new Set(dishIds).size !== dishIds.length) {
      throw new BadRequestException("Duplicate dish IDs are not allowed");
    }

    for (const item of items) {
      this.ensureValidObjectId(item.dishId, "dish ID");

      if (!Number.isInteger(item.sortOrder) || item.sortOrder < 0) {
        throw new BadRequestException(
          "Sort order must be a non-negative integer",
        );
      }
    }

    const updated = await this.dishRepository.bulkUpdateSortOrder(
      restaurantId,
      items,
      updatedBy,
    );

    if (!updated) {
      throw new BadRequestException(
        "Some dishes could not be updated. Please verify the dish IDs.",
      );
    }

    return {
      success: true,
      message: "Dish sort orders updated successfully",
    };
  }

  // ==========================================
  // SOFT DELETE / RESTORE
  // ==========================================

  async softDeleteDish(
    params: DishParamsDTO,
    deletedBy: string,
  ): Promise<DishActionResponseDTO> {
    this.ensureValidObjectId(deletedBy, "user ID");

    const dish = await this.getExistingDish(params.dishId, params.restaurantId);

    if (dish.isDeleted) {
      throw new BadRequestException("Dish is already deleted");
    }

    const deleted = await this.dishRepository.softDelete(
      params.dishId,
      params.restaurantId,
      deletedBy,
    );

    if (!deleted) {
      throw new NotFoundException("Dish  not found");
    }

    return {
      success: true,
      message: "Dish deleted successfully",
    };
  }

  async restoreDish(
    params: DishParamsDTO,
    updatedBy: string,
  ): Promise<AdminDishResponseDTO> {
    this.ensureValidObjectId(updatedBy, "user ID");

    const dish = await this.dishRepository.findByIdForAdmin(
      params.dishId,
      params.restaurantId,
    );

    if (!dish) {
      throw new NotFoundException("Dish not found");
    }

    if (!dish.isDeleted) {
      throw new BadRequestException("Dish is not deleted");
    }

    const restoredDish = await this.dishRepository.restore(
      params.dishId,
      params.restaurantId,
      updatedBy,
    );

    if (!restoredDish) {
      throw new NotFoundException("Dish not found");
    }

    return this.toAdminResponse(restoredDish);
  }

  // ==========================================
  // ORDER / RATING OPERATIONS
  // ==========================================

  async incrementTotalOrdered(
    restaurantId: string,
    dishId: string,
    quantity: number,
  ): Promise<DishActionResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(dishId, "dish ID");

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new BadRequestException(
        "Order quantity must be a positive integer",
      );
    }

    const updated = await this.dishRepository.incrementTotalOrdered(
      dishId,
      restaurantId,
      quantity,
    );

    if (!updated) {
      throw new NotFoundException("Dish not found");
    }

    return {
      success: true,
      message: "Dish order count updated successfully",
    };
  }

  async updateRatingStats(
    restaurantId: string,
    dishId: string,
    rating: {
      ratingAvg: number;
      ratingCount: number;
    },
  ): Promise<DishActionResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");
    this.ensureValidObjectId(dishId, "dish ID");

    if (
      !Number.isFinite(rating.ratingAvg) ||
      rating.ratingAvg < 0 ||
      rating.ratingAvg > 5
    ) {
      throw new BadRequestException("Rating average must be between 0 and 5");
    }

    if (!Number.isInteger(rating.ratingCount) || rating.ratingCount < 0) {
      throw new BadRequestException(
        "Rating count must be a non-negative integer",
      );
    }

    const updated = await this.dishRepository.updateRatingStats(
      dishId,
      restaurantId,
      rating,
    );

    if (!updated) {
      throw new NotFoundException("Dish not found");
    }

    return {
      success: true,
      message: "Dish rating statistics updated successfully",
    };
  }
}

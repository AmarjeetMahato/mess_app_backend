import { inject, injectable } from "tsyringe";
import type {
  CreateDishData,
  DishFilter,
  DishPaginatedResult,
  DishRatingUpdate,
  DishSortItem,
  IDishRepository,
  UpdateDishData,
} from "../../application/interfaces/repository/dish.repository.interface.js";
import type { DishEntity } from "../../domain/entity/dish.entity.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDish } from "../persistence/dist.interface.js";
import type { MongoModel } from "../../../../database/types/database.types.js";

@injectable()
export class DishRepository implements IDishRepository {
  constructor(
    @inject(TOKENS.DISH_MODEL)
    private readonly dishModel: MongoModel<IDish>,
  ) {}

  create(data: CreateDishData): Promise<DishEntity> {
    throw new Error("Method not implemented.");
  }
  findById(dishId: string, restaurantId: string): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  findByIdForAdmin(
    dishId: string,
    restaurantId: string,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  findBySlug(slug: string, restaurantId: string): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  findByName(name: string, restaurantId: string): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  existsById(dishId: string, restaurantId: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  existsBySlug(
    slug: string,
    restaurantId: string,
    excludeDishId?: string,
  ): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  existsByCategory(categoryId: string, restaurantId: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  findAvailableDishes(restaurantId: string): Promise<DishEntity[]> {
    throw new Error("Method not implemented.");
  }
  findAvailableDishesByCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<DishEntity[]> {
    throw new Error("Method not implemented.");
  }
  findFeaturedDishes(
    restaurantId: string,
    limit: number,
  ): Promise<DishEntity[]> {
    throw new Error("Method not implemented.");
  }
  findPopularDishes(
    restaurantId: string,
    limit: number,
  ): Promise<DishEntity[]> {
    throw new Error("Method not implemented.");
  }
  findAllForAdmin(filter: DishFilter): Promise<DishPaginatedResult> {
    throw new Error("Method not implemented.");
  }
  findAllByCategoryForAdmin(
    categoryId: string,
    restaurantId: string,
    page: number,
    limit: number,
  ): Promise<DishPaginatedResult> {
    throw new Error("Method not implemented.");
  }
  update(
    dishId: string,
    restaurantId: string,
    data: UpdateDishData,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  updateAvailability(
    dishId: string,
    restaurantId: string,
    isAvailable: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  updateRecommendation(
    dishId: string,
    restaurantId: string,
    isRecommended: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  updateSortOrder(
    dishId: string,
    restaurantId: string,
    sortOrder: number,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  bulkUpdateSortOrder(
    restaurantId: string,
    items: DishSortItem[],
    updatedBy: string,
  ): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  softDelete(
    dishId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  restore(
    dishId: string,
    restaurantId: string,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    throw new Error("Method not implemented.");
  }
  incrementTotalOrdered(
    dishId: string,
    restaurantId: string,
    quantity: number,
  ): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  updateRatingStats(
    dishId: string,
    restaurantId: string,
    rating: DishRatingUpdate,
  ): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  countByRestaurant(
    restaurantId: string,
    includeDeleted?: boolean,
  ): Promise<number> {
    throw new Error("Method not implemented.");
  }
  countAvailableByRestaurant(restaurantId: string): Promise<number> {
    throw new Error("Method not implemented.");
  }
  countByCategory(
    categoryId: string,
    restaurantId: string,
    includeDeleted?: boolean,
  ): Promise<number> {
    throw new Error("Method not implemented.");
  }
  permanentlyDelete(dishId: string, restaurantId: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
}

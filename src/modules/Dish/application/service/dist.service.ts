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
} from "../dtos/request/update-dish.dto.js";
import type {
  AdminDishResponseDTO,
  CustomerDishResponseDTO,
} from "../dtos/response/dish-response.dto.js";

@injectable()
export class DishService implements IDishService {
  constructor(
    @inject(TOKENS.DISH_REPOSITORY)
    private dishRepository: DishRepository,
  ) {}
  createDish(
    restaurantId: string,
    createdBy: string,
    data: CreateDishDTO,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getDishById(
    restaurantId: string,
    dishId: string,
  ): Promise<CustomerDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getDishBySlug(
    restaurantId: string,
    params: DishSlugParamsDTO,
  ): Promise<CustomerDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getAvailableDishes(restaurantId: string): Promise<CustomerDishResponseDTO[]> {
    throw new Error("Method not implemented.");
  }
  getAvailableDishesByCategory(
    restaurantId: string,
    params: CategoryDishParamsDTO,
  ): Promise<CustomerDishResponseDTO[]> {
    throw new Error("Method not implemented.");
  }
  getFeaturedDishes(
    restaurantId: string,
    limit?: number,
  ): Promise<CustomerDishResponseDTO[]> {
    throw new Error("Method not implemented.");
  }
  getPopularDishes(
    restaurantId: string,
    limit?: number,
  ): Promise<CustomerDishResponseDTO[]> {
    throw new Error("Method not implemented.");
  }
  getDishByIdForAdmin(params: DishParamsDTO): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getAllDishesForAdmin(
    restaurantId: string,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>> {
    throw new Error("Method not implemented.");
  }
  getAllDishesByCategoryForAdmin(
    params: CategoryDishParamsDTO,
    query: DishQueryDTO,
  ): Promise<DishPaginatedResponseDTO<AdminDishResponseDTO>> {
    throw new Error("Method not implemented.");
  }
  updateDish(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishDTO,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateDishAvailability(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishAvailabilityDTO,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateDishRecommendation(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishRecommendationDTO,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateDishSortOrder(
    params: DishParamsDTO,
    updatedBy: string,
    data: UpdateDishSortOrderDTO,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  bulkUpdateDishSortOrder(
    restaurantId: string,
    updatedBy: string,
    items: { dishId: string; sortOrder: number }[],
  ): Promise<DishActionResponseDTO> {
    throw new Error("Method not implemented.");
  }
  softDeleteDish(
    params: DishParamsDTO,
    deletedBy: string,
  ): Promise<DishActionResponseDTO> {
    throw new Error("Method not implemented.");
  }
  restoreDish(
    params: DishParamsDTO,
    updatedBy: string,
  ): Promise<AdminDishResponseDTO> {
    throw new Error("Method not implemented.");
  }
  incrementTotalOrdered(
    restaurantId: string,
    dishId: string,
    quantity: number,
  ): Promise<DishActionResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateRatingStats(
    restaurantId: string,
    dishId: string,
    rating: { ratingAvg: number; ratingCount: number },
  ): Promise<DishActionResponseDTO> {
    throw new Error("Method not implemented.");
  }
}

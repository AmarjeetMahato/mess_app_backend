import { inject, injectable } from "tsyringe";
import type { IRestaurantService } from "../interfaces/service/restaurant.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import { RestaurantResponseMapper } from "../../infrastructure/mappers/restaurant-response.mapper.js";
import type { CreateRestaurantDTO } from "../dtos/request/create-restaurant.dto.js";
import type {
  RestaurantParamsDTO,
  RestaurantQueryDTO,
} from "../dtos/request/restaurant.dto.js";
import type {
  UpdateRestaurantDTO,
  UpdateRestaurantOpenStatusDTO,
  UpdateRestaurantActiveStatusDTO,
} from "../dtos/request/update-restaurant.dto.js";
import type { PaginatedRestaurantResponseDTO } from "../dtos/response/paginated-restaurant-response.dto.js";
import type { RestaurantResponseDTO } from "../dtos/response/restaurant-response.dto.js";
import type { IRestaurantRepository } from "../interfaces/reppository/restaurant.repository.interface.js";
import { NotFoundException } from "../../../../shared/exceptions/index.js";

@injectable()
export class RestaurautService implements IRestaurantService {
  constructor(
    @inject(TOKENS.RESTAURANT_REPOSITORY)
    private readonly restaurantRepository: IRestaurantRepository,
  ) {}

  /**
   * Create a new restaurant.
   */
  async createRestaurant(
    data: CreateRestaurantDTO,
    ownerId: string,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.create({
      ...data,
      ownerId,
    });

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  /**
   * Get restaurant by ID.
   */
  async getRestaurantById(
    params: RestaurantParamsDTO,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.findById(
      params.restaurantId,
    );

    if (!restaurant) {
      throw new NotFoundException("Restaurant not found");
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  /**
   * Get restaurant by slug.
   */
  async getRestaurantBySlug(slug: string): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.findBySlug(slug);

    if (!restaurant) {
      throw new NotFoundException("Restaurant not found");
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  /**
   * Get all restaurants belonging to an owner.
   */
  async getMyRestaurants(ownerId: string): Promise<RestaurantResponseDTO[]> {
    const restaurants = await this.restaurantRepository.findByOwnerId(ownerId);

    return RestaurantResponseMapper.toResponseList(restaurants);
  }

  /**
   * Get all restaurants with filtering and pagination.
   */
  async getAllRestaurants(
    query: RestaurantQueryDTO,
  ): Promise<PaginatedRestaurantResponseDTO> {
    const result = await this.restaurantRepository.findAll(query);

    return {
      items: RestaurantResponseMapper.toResponseList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }

  /**
   * Update restaurant details.
   */
  async updateRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
    data: UpdateRestaurantDTO,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.updateByIdAndOwnerId(
      params.restaurantId,
      ownerId,
      data,
    );

    if (!restaurant) {
      throw new NotFoundException(
        "Restaurant not found or you do not have permission to update it",
      );
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  /**
   * Update restaurant open/closed status.
   */
  async updateRestaurantOpenStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantOpenStatusDTO,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.updateOpenStatus(
      params.restaurantId,
      data.isOpen,
    );

    if (!restaurant) {
      throw new NotFoundException("Restaurant not found");
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  /**
   * Update restaurant active/inactive status.
   */
  async updateRestaurantActiveStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantActiveStatusDTO,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.updateActiveStatus(
      params.restaurantId,
      data.isActive,
    );

    if (!restaurant) {
      throw new NotFoundException("Restaurant not found");
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  // Soft delete restaurant
  async deleteRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
  ): Promise<void> {
    const restaurant = await this.restaurantRepository.softDeleteByIdAndOwnerId(
      params.restaurantId,
      ownerId,
    );

    if (!restaurant) {
      throw new NotFoundException(
        "Restaurant not found or you do not have permission to delete it",
      );
    }
  }

  // Restore soft-deleted restaurant
  async restoreRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.restoreByIdAndOwnerId(
      params.restaurantId,
      ownerId,
    );

    if (!restaurant) {
      throw new NotFoundException(
        "Deleted restaurant not found or you do not have permission to restore it",
      );
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  // Permanently delete restaurant
  async permanentlyDeleteRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
  ): Promise<void> {
    const isDeleted =
      await this.restaurantRepository.permanentlyDeleteByIdAndOwnerId(
        params.restaurantId,
        ownerId,
      );

    if (!isDeleted) {
      throw new NotFoundException(
        "Deleted restaurant not found or you do not have permission to permanently delete it",
      );
    }
  }

  // Get deleted restaurant by ID
  async getDeletedRestaurantById(
    params: RestaurantParamsDTO,
  ): Promise<RestaurantResponseDTO> {
    const restaurant = await this.restaurantRepository.findDeletedById(
      params.restaurantId,
    );

    if (!restaurant) {
      throw new NotFoundException("Deleted restaurant not found");
    }

    return RestaurantResponseMapper.toResponse(restaurant);
  }

  // Get all deleted restaurants belonging to owner
  async getMyDeletedRestaurants(
    ownerId: string,
  ): Promise<RestaurantResponseDTO[]> {
    const restaurants =
      await this.restaurantRepository.findDeletedByOwnerId(ownerId);

    return RestaurantResponseMapper.toResponseList(restaurants);
  }
}

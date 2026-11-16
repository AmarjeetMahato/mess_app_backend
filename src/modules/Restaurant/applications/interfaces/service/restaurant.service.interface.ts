import type { CreateRestaurantDTO } from "../../dtos/request/create-restaurant.dto.js";
import type {
  RestaurantParamsDTO,
  RestaurantQueryDTO,
} from "../../dtos/request/restaurant.dto.js";
import type {
  UpdateRestaurantDTO,
  UpdateRestaurantOpenStatusDTO,
  UpdateRestaurantActiveStatusDTO,
} from "../../dtos/request/update-restaurant.dto.js";
import type { PaginatedRestaurantResponseDTO } from "../../dtos/response/paginated-restaurant-response.dto.js";
import type { RestaurantResponseDTO } from "../../dtos/response/restaurant-response.dto.js";

export interface IRestaurantService {
  // Create
  createRestaurant(
    data: CreateRestaurantDTO,
    ownerId: string,
  ): Promise<RestaurantResponseDTO>;

  // Read
  getRestaurantById(
    params: RestaurantParamsDTO,
  ): Promise<RestaurantResponseDTO>;

  getRestaurantBySlug(slug: string): Promise<RestaurantResponseDTO>;

  getMyRestaurants(ownerId: string): Promise<RestaurantResponseDTO[]>;

  getAllRestaurants(
    query: RestaurantQueryDTO,
  ): Promise<PaginatedRestaurantResponseDTO>;

  // Update restaurant details
  updateRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
    data: UpdateRestaurantDTO,
  ): Promise<RestaurantResponseDTO>;

  // Update open / closed status
  updateRestaurantOpenStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantOpenStatusDTO,
  ): Promise<RestaurantResponseDTO>;

  // Activate / deactivate
  updateRestaurantActiveStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantActiveStatusDTO,
  ): Promise<RestaurantResponseDTO>;
}

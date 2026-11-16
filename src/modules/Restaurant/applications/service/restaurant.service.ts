import { injectable } from "tsyringe";
import type { IRestaurantService } from "../interfaces/service/restaurant.service.interface.js";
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

@injectable()
export class RestaurautService implements IRestaurantService {
  createRestaurant(
    data: CreateRestaurantDTO,
    ownerId: string,
  ): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getRestaurantById(
    params: RestaurantParamsDTO,
  ): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getRestaurantBySlug(slug: string): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  getMyRestaurants(ownerId: string): Promise<RestaurantResponseDTO[]> {
    throw new Error("Method not implemented.");
  }
  getAllRestaurants(
    query: RestaurantQueryDTO,
  ): Promise<PaginatedRestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateRestaurant(
    params: RestaurantParamsDTO,
    ownerId: string,
    data: UpdateRestaurantDTO,
  ): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateRestaurantOpenStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantOpenStatusDTO,
  ): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
  updateRestaurantActiveStatus(
    params: RestaurantParamsDTO,
    data: UpdateRestaurantActiveStatusDTO,
  ): Promise<RestaurantResponseDTO> {
    throw new Error("Method not implemented.");
  }
}

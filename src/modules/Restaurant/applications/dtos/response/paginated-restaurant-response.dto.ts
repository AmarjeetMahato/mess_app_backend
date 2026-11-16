import type { RestaurantResponseDTO } from "./restaurant-response.dto.js";

export interface PaginatedRestaurantResponseDTO {
  items: RestaurantResponseDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

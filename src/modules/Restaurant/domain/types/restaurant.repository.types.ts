import type { RestaurantEntityProps } from "../entites/restauraut.entity.js";

export type RestaurantCreateInput = Omit<
  RestaurantEntityProps,
  "id" | "ratingAvg" | "ratingCount" | "createdAt" | "updatedAt"
>;

export type RestaurantUpdateInput = Partial<
  Omit<RestaurantCreateInput, "ownerId" | "isOpen" | "isActive">
>;

export interface RestaurantQuery {
  page: number;
  limit: number;
  search?: string;
  ownerId?: string;
  zoneCode?: string;
  isOpen?: boolean;
  isActive?: boolean;
}

export interface PaginatedRestaurants {
  items: RestaurantEntityProps[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

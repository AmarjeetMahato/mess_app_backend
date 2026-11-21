import type {
  RestaurantEntity,
  RestaurantEntityProps,
} from "../entites/restauraut.entity.js";

export type RestaurantCreateInput = Omit<
  RestaurantEntityProps,
  | "id"
  | "ratingAvg"
  | "ratingCount"
  | "createdAt"
  | "updatedAt"
  | "isDeleted"
  | "deletedAt"
>;

export type RestaurantUpdateInput = {
  [K in keyof Omit<RestaurantCreateInput, "ownerId" | "isOpen" | "isActive">]?:
    RestaurantCreateInput[K] | undefined;
};

export interface RestaurantQuery {
  page: number;
  limit: number;
  search?: string | undefined;
  ownerId?: string | undefined;
  zoneCode?: string | undefined;
  isOpen?: "true" | "false" | undefined;
  isActive?: "true" | "false" | undefined;
}

export interface PaginatedRestaurants {
  items: RestaurantEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

import type { CategoryEntity } from "../entities/category.entity.js";

export interface PaginatedCategories {
  items: CategoryEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type RestaurantParams = {
  restaurantId: string;
};

export type CategoryParams = {
  categoryId: string;
};

export type RestaurantCategoryParams = {
  restaurantId: string;
  categoryId: string;
};

export type RestaurantSlugParams = {
  restaurantId: string;
  slug: string;
};

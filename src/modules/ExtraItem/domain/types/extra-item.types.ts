// -----------------------------------------
// REPOSITORY QUERY
// -----------------------------------------

import type { ExtraItemEntity } from "../entity/extraItem.entity.js";

export interface ExtraItemRepositoryQuery {
  restaurantId: string;

  page: number;
  limit: number;

  search?: string | undefined;
  category?: string | undefined;

  minPrice?: number | undefined;
  maxPrice?: number | undefined;

  isActive?: boolean | undefined;
  isDeleted?: boolean | undefined;

  sortBy?:
    "name" | "price" | "category" | "createdAt" | "updatedAt" | undefined;

  sortOrder?: "asc" | "desc" | undefined;
}

// -----------------------------------------
// REPOSITORY RESULT
// -----------------------------------------

export interface ExtraItemRepositoryResult {
  items: ExtraItemEntity[];
  totalItems: number;
}

// -----------------------------------------
// UPDATE DATA
// -----------------------------------------

export interface ExtraItemUpdateData {
  name?: string;
  price?: number;
  imageUrl?: string;
  category?: ExtraItemEntity["category"];
  stock?: number;
}

// -----------------------------------------
// STOCK UPDATE RESULT
// -----------------------------------------

export interface ExtraItemStockUpdate {
  extraItemId: string;
  quantity: number;
}

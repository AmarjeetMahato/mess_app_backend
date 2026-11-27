import type { MessPlanEntity } from "../entities/mess.entity.js";

export interface MessPlanFilter {
  restaurantId: string;
  name?: "Basic" | "Standard" | "Premium";
  isActive?: boolean;
  isPopular?: boolean;
  isDeleted?: boolean;
  search?: string;
}

export interface MessPlanPaginationOptions {
  page: number;
  limit: number;
  sortBy?: "createdAt" | "updatedAt" | "monthlyPrice" | "name";
  sortOrder?: "asc" | "desc";
}

// --------------------------------------------------
// PAGINATION RESULT
// --------------------------------------------------

export interface MessPlanPaginationResult {
  data: MessPlanEntity[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

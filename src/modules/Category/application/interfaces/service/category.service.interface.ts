import type { CreateCategoryDTO } from "../../dto/request/create-category.dto.js";
import type { CategoryQueryDTO } from "../../dto/request/fetch-category-list.dto.js";
import type { UpdateCategoryDTO } from "../../dto/request/update-category.dto.js";
import type {
  AdminCategoryResponseDTO,
  PaginatedAdminCategoryResponseDTO,
} from "../../dto/response/category-resoponse-admin.dto.js";
import type {
  CategoryResponseDTO,
  PaginatedCategoryResponseDTO,
} from "../../dto/response/category-response.dto.js";

export interface ICategoryService {
  // ==========================================
  // ADMIN - CREATE
  // ==========================================

  createCategory(
    restaurantId: string,
    createdBy: string,
    data: CreateCategoryDTO,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // ADMIN - FIND
  // ==========================================

  getCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO>;

  getAllCategories(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedAdminCategoryResponseDTO>;

  getDeletedCategories(
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO[]>;

  getDeletedCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // USER - FIND
  // ==========================================

  getPublicCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryResponseDTO>;

  getPublicCategoryBySlug(
    slug: string,
    restaurantId: string,
  ): Promise<CategoryResponseDTO>;

  getPublicCategories(restaurantId: string): Promise<CategoryResponseDTO[]>;

  getPublicCategoriesPaginated(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedCategoryResponseDTO>;

  // ==========================================
  // ADMIN - UPDATE
  // ==========================================

  updateCategory(
    categoryId: string,
    restaurantId: string,
    updatedBy: string,
    data: UpdateCategoryDTO,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // ADMIN - ACTIVE STATUS
  // ==========================================

  updateCategoryActiveStatus(
    categoryId: string,
    restaurantId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // ADMIN - SOFT DELETE
  // ==========================================

  deleteCategory(
    categoryId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // ADMIN - RESTORE
  // ==========================================

  restoreCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO>;

  // ==========================================
  // ADMIN - PERMANENT DELETE
  // ==========================================

  permanentlyDeleteCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<void>;
}

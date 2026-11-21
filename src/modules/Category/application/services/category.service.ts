import { injectable, inject } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "../../../../shared/exceptions/index.js";
import { CategoryResponseMapper } from "../../infrastructure/mappers/category-response.mapper.js";
import type { CreateCategoryDTO } from "../dto/request/create-category.dto.js";
import type { CategoryQueryDTO } from "../dto/request/fetch-category-list.dto.js";
import type { UpdateCategoryDTO } from "../dto/request/update-category.dto.js";
import type {
  AdminCategoryResponseDTO,
  PaginatedAdminCategoryResponseDTO,
} from "../dto/response/category-resoponse-admin.dto.js";
import type {
  CategoryResponseDTO,
  PaginatedCategoryResponseDTO,
} from "../dto/response/category-response.dto.js";
import type { ICategoryRepository } from "../interfaces/repository/category.repository.interface.js";
import type { ICategoryService } from "../interfaces/service/category.service.interface.js";

@injectable()
export class CategoryService implements ICategoryService {
  constructor(
    @inject(TOKENS.CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  // ==========================================
  // CREATE CATEGORY
  // ==========================================

  async createCategory(
    restaurantId: string,
    createdBy: string,
    data: CreateCategoryDTO,
  ): Promise<AdminCategoryResponseDTO> {
    const slugExists = await this.categoryRepository.existsBySlug(
      restaurantId,
      data.slug,
    );

    if (slugExists) {
      throw new ConflictException(
        `Category with slug '${data.slug}' already exists`,
      );
    }

    const category = await this.categoryRepository.create({
      ...data,
      restaurantId,
      createdBy,
    });

    return CategoryResponseMapper.toAdminResponse(category);
  }

  // ==========================================
  // GET CATEGORY BY ID - ADMIN
  // ==========================================

  async getCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO> {
    const category = await this.categoryRepository.findByIdAndRestaurantId(
      categoryId,
      restaurantId,
    );

    if (!category) {
      throw new NotFoundException("Category not found in this restaurant");
    }

    return CategoryResponseMapper.toAdminResponse(category);
  }

  // ==========================================
  // GET ALL CATEGORIES - ADMIN
  // ==========================================

  async getAllCategories(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedAdminCategoryResponseDTO> {
    const result = await this.categoryRepository.findAll(restaurantId, query);

    return CategoryResponseMapper.toPaginatedAdminResponse(result);
  }

  // ==========================================
  // GET DELETED CATEGORIES
  // ==========================================

  async getDeletedCategories(
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO[]> {
    const categories =
      await this.categoryRepository.findDeletedByRestaurantId(restaurantId);

    return CategoryResponseMapper.toAdminResponseList(categories);
  }

  // ==========================================
  // GET DELETED CATEGORY BY ID
  // ==========================================

  async getDeletedCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO> {
    const category =
      await this.categoryRepository.findDeletedByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!category) {
      throw new NotFoundException(
        "Deleted category not found in this restaurant",
      );
    }

    return CategoryResponseMapper.toAdminResponse(category);
  }

  // ==========================================
  // PUBLIC - GET CATEGORY BY ID
  // ==========================================

  async getPublicCategoryById(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryResponseDTO> {
    const category = await this.categoryRepository.findByIdAndRestaurantId(
      categoryId,
      restaurantId,
    );

    if (!category || !category.isActive) {
      throw new NotFoundException("Category not found");
    }

    return CategoryResponseMapper.toUserResponse(category);
  }

  // ==========================================
  // PUBLIC - GET CATEGORY BY SLUG
  // ==========================================

  async getPublicCategoryBySlug(
    slug: string,
    restaurantId: string,
  ): Promise<CategoryResponseDTO> {
    const category = await this.categoryRepository.findBySlug(
      restaurantId,
      slug,
    );

    if (!category || !category.isActive) {
      throw new NotFoundException("Category not found");
    }

    return CategoryResponseMapper.toUserResponse(category);
  }

  // ==========================================
  // PUBLIC - GET ALL CATEGORIES
  // ==========================================

  async getPublicCategories(
    restaurantId: string,
  ): Promise<CategoryResponseDTO[]> {
    const categories =
      await this.categoryRepository.findByRestaurantId(restaurantId);

    const activeCategories = categories.filter((category) => category.isActive);

    return CategoryResponseMapper.toUserResponseList(activeCategories);
  }

  // ==========================================
  // PUBLIC - GET PAGINATED CATEGORIES
  // ==========================================

  async getPublicCategoriesPaginated(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedCategoryResponseDTO> {
    // Public users must never access inactive categories.
    const publicQuery: CategoryQueryDTO = {
      ...query,
      isActive: "true",
    };

    const result = await this.categoryRepository.findAll(
      restaurantId,
      publicQuery,
    );

    return CategoryResponseMapper.toPaginatedUserResponse(result);
  }

  // ==========================================
  // UPDATE CATEGORY
  // ==========================================

  async updateCategory(
    categoryId: string,
    restaurantId: string,
    updatedBy: string,
    data: UpdateCategoryDTO,
  ): Promise<AdminCategoryResponseDTO> {
    if (Object.keys(data).length === 0) {
      throw new BadRequestException(
        "At least one field is required to update category",
      );
    }

    // Check category existence and restaurant ownership.
    const existingCategory =
      await this.categoryRepository.findByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!existingCategory) {
      throw new NotFoundException("Category not found in this restaurant");
    }

    // Check duplicate slug only when slug is being changed.
    if (data.slug && data.slug !== existingCategory.slug) {
      const slugExists = await this.categoryRepository.existsBySlugExcludingId(
        restaurantId,
        data.slug,
        categoryId,
      );

      if (slugExists) {
        throw new ConflictException(
          `Category with slug '${data.slug}' already exists`,
        );
      }
    }

    const updatedCategory =
      await this.categoryRepository.updateByIdAndRestaurantId(
        categoryId,
        restaurantId,
        {
          ...data,
          updatedBy,
        },
      );

    if (!updatedCategory) {
      throw new NotFoundException(
        "Category could not be updated because it no longer exists",
      );
    }

    return CategoryResponseMapper.toAdminResponse(updatedCategory);
  }

  // ==========================================
  // UPDATE ACTIVE STATUS
  // ==========================================

  async updateCategoryActiveStatus(
    categoryId: string,
    restaurantId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<AdminCategoryResponseDTO> {
    const category =
      await this.categoryRepository.updateActiveStatusByRestaurantId(
        categoryId,
        restaurantId,
        isActive,
        updatedBy,
      );

    if (!category) {
      throw new NotFoundException("Category not found or already deleted");
    }

    return CategoryResponseMapper.toAdminResponse(category);
  }

  // ==========================================
  // SOFT DELETE CATEGORY
  // ==========================================

  async deleteCategory(
    categoryId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<AdminCategoryResponseDTO> {
    const category =
      await this.categoryRepository.softDeleteByIdAndRestaurantId(
        categoryId,
        restaurantId,
        deletedBy,
      );

    if (!category) {
      throw new NotFoundException("Category not found or already deleted");
    }

    return CategoryResponseMapper.toAdminResponse(category);
  }

  // ==========================================
  // RESTORE CATEGORY
  // ==========================================

  async restoreCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<AdminCategoryResponseDTO> {
    const deletedCategory =
      await this.categoryRepository.findDeletedByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!deletedCategory) {
      throw new NotFoundException(
        "Deleted category not found in this restaurant",
      );
    }

    // A restored category must not violate the unique slug constraint.
    const slugExists = await this.categoryRepository.existsBySlug(
      restaurantId,
      deletedCategory.slug,
    );

    if (slugExists) {
      throw new ConflictException(
        `Cannot restore category. Slug '${deletedCategory.slug}' is already being used by another category`,
      );
    }

    const restoredCategory =
      await this.categoryRepository.restoreByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!restoredCategory) {
      throw new NotFoundException("Category could not be restored");
    }

    return CategoryResponseMapper.toAdminResponse(restoredCategory);
  }

  // ==========================================
  // PERMANENT DELETE CATEGORY
  // ==========================================

  async permanentlyDeleteCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<void> {
    // Only soft-deleted categories can be permanently deleted.
    const deletedCategory =
      await this.categoryRepository.findDeletedByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!deletedCategory) {
      throw new NotFoundException(
        "Deleted category not found in this restaurant",
      );
    }

    const deleted =
      await this.categoryRepository.permanentlyDeleteByIdAndRestaurantId(
        categoryId,
        restaurantId,
      );

    if (!deleted) {
      throw new BadRequestException("Unable to permanently delete category");
    }
  }
}

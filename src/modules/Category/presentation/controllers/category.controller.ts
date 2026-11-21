import { inject, injectable } from "tsyringe";
import type { Request, Response, NextFunction } from "express";
import type { ICategoryService } from "../../application/interfaces/service/category.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type {
  AuthenticatedParamsRequest,
  AuthenticatedParamsQueryRequest,
  ParamsQueryRequest,
} from "../../../../shared/types/authenticated-request.type.js";
import type { CreateCategoryDTO } from "../../application/dto/request/create-category.dto.js";
import type {
  RestaurantParams,
  RestaurantCategoryParams,
  CategoryQueryDTO,
  RestaurantSlugParams,
} from "../../application/dto/request/fetch-category-list.dto.js";
import type { UpdateCategoryDTO } from "../../application/dto/request/update-category.dto.js";

@injectable()
export class CategoryController {
  constructor(
    @inject(TOKENS.CATEGORY_SERVICE)
    private readonly categoryService: ICategoryService,
  ) {}

  // ==========================================
  // ADMIN - CREATE CATEGORY
  // ==========================================

  createCategory = async (
    req: AuthenticatedParamsRequest<RestaurantParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId } = req.params;
      const createdBy = req.user.userId;

      const category = await this.categoryService.createCategory(
        restaurantId,
        createdBy,
        req.body,
      );

      res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET CATEGORY BY ID
  // ==========================================

  getCategoryById = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;

      const category = await this.categoryService.getCategoryById(
        categoryId,
        restaurantId,
      );

      res.status(200).json({
        success: true,
        message: "Category retrieved successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET ALL CATEGORIES
  // ==========================================

  getAllCategories = async (
    req: AuthenticatedParamsQueryRequest<RestaurantParams, CategoryQueryDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId } = req.params;

      const categories = await this.categoryService.getAllCategories(
        restaurantId,
        req.query,
      );

      res.status(200).json({
        success: true,
        message: "Categories retrieved successfully",
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET DELETED CATEGORIES
  // ==========================================

  getDeletedCategories = async (
    req: AuthenticatedParamsRequest<RestaurantParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId } = req.params;

      const categories =
        await this.categoryService.getDeletedCategories(restaurantId);

      res.status(200).json({
        success: true,
        message: "Deleted categories retrieved successfully",
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET DELETED CATEGORY BY ID
  // ==========================================

  getDeletedCategoryById = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;

      const category = await this.categoryService.getDeletedCategoryById(
        categoryId,
        restaurantId,
      );

      res.status(200).json({
        success: true,
        message: "Deleted category retrieved successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // PUBLIC - GET CATEGORY BY ID
  // ==========================================

  getPublicCategoryById = async (
    req: Request<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;

      const category = await this.categoryService.getPublicCategoryById(
        categoryId,
        restaurantId,
      );

      res.status(200).json({
        success: true,
        message: "Category retrieved successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // PUBLIC - GET CATEGORY BY SLUG
  // ==========================================

  getPublicCategoryBySlug = async (
    req: Request<RestaurantSlugParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { slug, restaurantId } = req.params;

      const category = await this.categoryService.getPublicCategoryBySlug(
        slug,
        restaurantId,
      );

      res.status(200).json({
        success: true,
        message: "Category retrieved successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // PUBLIC - GET ALL CATEGORIES
  // ==========================================

  getPublicCategories = async (
    req: Request<RestaurantParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId } = req.params;

      const categories =
        await this.categoryService.getPublicCategories(restaurantId);

      res.status(200).json({
        success: true,
        message: "Categories retrieved successfully",
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // PUBLIC - GET PAGINATED CATEGORIES
  // ==========================================

  getPublicCategoriesPaginated = async (
    req: ParamsQueryRequest<RestaurantParams, CategoryQueryDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId } = req.params;

      const categories =
        await this.categoryService.getPublicCategoriesPaginated(
          restaurantId,
          req.query,
        );

      res.status(200).json({
        success: true,
        message: "Categories retrieved successfully",
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - UPDATE CATEGORY
  // ==========================================

  updateCategory = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;
      const updatedBy = req.user.userId;

      const category = await this.categoryService.updateCategory(
        categoryId,
        restaurantId,
        updatedBy,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - UPDATE ACTIVE STATUS
  // ==========================================

  updateCategoryActiveStatus = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;
      const updatedBy = req.user.userId;

      const category = await this.categoryService.updateCategoryActiveStatus(
        categoryId,
        restaurantId,
        req.body.isActive,
        updatedBy,
      );

      res.status(200).json({
        success: true,
        message: "Category status updated successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - SOFT DELETE CATEGORY
  // ==========================================

  deleteCategory = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;
      const deletedBy = req.user.userId;

      const category = await this.categoryService.deleteCategory(
        categoryId,
        restaurantId,
        deletedBy,
      );

      res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - RESTORE CATEGORY
  // ==========================================

  restoreCategory = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;

      const category = await this.categoryService.restoreCategory(
        categoryId,
        restaurantId,
      );

      res.status(200).json({
        success: true,
        message: "Category restored successfully",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - PERMANENT DELETE
  // ==========================================

  permanentlyDeleteCategory = async (
    req: AuthenticatedParamsRequest<RestaurantCategoryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { categoryId, restaurantId } = req.params;

      await this.categoryService.permanentlyDeleteCategory(
        categoryId,
        restaurantId,
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

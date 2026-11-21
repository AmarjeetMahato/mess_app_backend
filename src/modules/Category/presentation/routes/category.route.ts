import { Router, type RequestHandler } from "express";

import { CategoryController } from "../controllers/category.controller.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { asQueryHandler } from "../../../../shared/types/typed-handler.js";
import { restaurantParamsSchema } from "../../../Restaurant/applications/dtos/request/restaurant.dto.js";
import { createCategorySchema } from "../../application/dto/request/create-category.dto.js";
import {
  categoryQuerySchema,
  restaurantCategoryParamsSchema,
  type CategoryQueryDTO,
  type RestaurantParams,
} from "../../application/dto/request/fetch-category-list.dto.js";
import {
  restaurantSlugParamsSchema,
  updateCategorySchema,
  updateCategoryStatusSchema,
} from "../../application/dto/request/update-category.dto.js";
import { publicQueryHandler } from "../../../../shared/types/public-query-handler.js";
import { authenticatedQueryHandler } from "../../../../shared/types/authenticated-query-handler.js";

export function createCategoryRouter(
  controller: CategoryController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  // Important: inherit restaurantId from the parent router.
  const router = Router({ mergeParams: true });

  // Admin authentication and authorization.
  const adminMiddleware: RequestHandler[] = [authenticate, authorizeAdmin];

  // ==========================================
  // ADMIN ROUTES
  // ==========================================

  // CREATE CATEGORY
  router.post(
    "/",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(createCategorySchema, "body"),
    controller.createCategory,
  );

  // GET ALL CATEGORIES (ADMIN)
  router.get(
    "/admin",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(categoryQuerySchema, "query"),
    authenticatedQueryHandler<RestaurantParams, CategoryQueryDTO>(
      controller.getAllCategories,
    ),
  );
  // GET DELETED CATEGORIES
  router.get(
    "/admin/deleted",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    controller.getDeletedCategories,
  );

  // GET DELETED CATEGORY BY ID
  router.get(
    "/admin/deleted/:categoryId",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.getDeletedCategoryById,
  );

  // GET CATEGORY BY ID (ADMIN)
  router.get(
    "/admin/:categoryId",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.getCategoryById,
  );

  // UPDATE CATEGORY
  router.patch(
    "/admin/:categoryId",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    validateRequest(updateCategorySchema, "body"),
    controller.updateCategory,
  );

  // UPDATE CATEGORY ACTIVE STATUS
  router.patch(
    "/admin/:categoryId/status",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    validateRequest(updateCategoryStatusSchema, "body"),
    controller.updateCategoryActiveStatus,
  );

  // SOFT DELETE CATEGORY
  router.delete(
    "/admin/:categoryId",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.deleteCategory,
  );

  // RESTORE CATEGORY
  router.patch(
    "/admin/:categoryId/restore",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.restoreCategory,
  );

  // PERMANENTLY DELETE CATEGORY
  router.delete(
    "/admin/:categoryId/permanent",
    ...adminMiddleware,
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.permanentlyDeleteCategory,
  );

  // ==========================================
  // PUBLIC ROUTES
  // ==========================================

  // GET ALL ACTIVE CATEGORIES
  router.get(
    "/",
    validateRequest(restaurantParamsSchema, "params"),
    controller.getPublicCategories,
  );

  // GET PAGINATED ACTIVE CATEGORIES
  router.get(
    "/paginated",
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(categoryQuerySchema, "query"),
    publicQueryHandler<RestaurantParams, CategoryQueryDTO>(
      controller.getPublicCategoriesPaginated,
    ),
  );
  // GET CATEGORY BY SLUG
  router.get(
    "/slug/:slug",
    validateRequest(restaurantSlugParamsSchema, "params"),
    controller.getPublicCategoryBySlug,
  );

  // GET CATEGORY BY ID
  router.get(
    "/:categoryId",
    validateRequest(restaurantCategoryParamsSchema, "params"),
    controller.getPublicCategoryById,
  );

  return router;
}

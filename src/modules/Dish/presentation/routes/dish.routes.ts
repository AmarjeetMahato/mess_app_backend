import { Router, type RequestHandler } from "express";
import type { DishController } from "../controller/dish.controller.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { asQueryHandler } from "../../../../shared/types/typed-handler.js";
import { restaurantParamsSchema } from "../../../Restaurant/applications/dtos/request/restaurant.dto.js";
import { createDishSchema } from "../../application/dtos/request/create-dish.dto.js";
import {
  categoryDishParamsSchema,
  dishSlugParamsSchema,
  dishParamsSchema,
} from "../../application/dtos/request/params.dto.js";
import {
  dishQuerySchema,
  type DishQueryDTO,
} from "../../application/dtos/request/query-dish.dto.js";
import {
  updateDishSchema,
  updateDishAvailabilitySchema,
  updateDishRecommendationSchema,
  updateDishSortOrderSchema,
} from "../../application/dtos/request/update-dish.dto.js";

export function createDishRouter(
  controller: DishController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All dish routes require authentication.
  router.use(authenticate);

  // ==========================================
  // CUSTOMER QUERIES
  // ==========================================

  // CUSTOMER: GET AVAILABLE DISHES
  router.get(
    "/:restaurantId/available",
    validateRequest(restaurantParamsSchema, "params"),
    controller.getAvailableDishes,
  );

  // CUSTOMER: GET AVAILABLE DISHES BY CATEGORY
  router.get(
    "/:restaurantId/available/category/:categoryId",
    validateRequest(categoryDishParamsSchema, "params"),
    controller.getAvailableDishesByCategory,
  );

  // CUSTOMER: GET FEATURED DISHES
  router.get(
    "/:restaurantId/featured",
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(dishQuerySchema, "query"),
    asQueryHandler<DishQueryDTO>(controller.getFeaturedDishes),
  );

  // CUSTOMER: GET POPULAR DISHES
  router.get(
    "/:restaurantId/popular",
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(dishQuerySchema, "query"),
    asQueryHandler<DishQueryDTO>(controller.getPopularDishes),
  );

  // CUSTOMER: GET DISH BY SLUG
  router.get(
    "/:restaurantId/slug/:slug",
    validateRequest(dishSlugParamsSchema, "params"),
    controller.getDishBySlug,
  );

  // CUSTOMER: GET DISH BY ID
  router.get(
    "/:restaurantId/:dishId",
    validateRequest(dishParamsSchema, "params"),
    controller.getDishById,
  );

  // ==========================================
  // ADMIN: CREATE DISH
  // ==========================================

  router.post(
    "/:restaurantId",
    authorizeAdmin,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(createDishSchema, "body"),
    controller.createDish,
  );

  // ==========================================
  // ADMIN QUERIES
  // ==========================================

  // ADMIN: GET ALL DISHES
  router.get(
    "/:restaurantId/admin",
    authorizeAdmin,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(dishQuerySchema, "query"),
    asQueryHandler<DishQueryDTO>(controller.getAllDishesForAdmin),
  );

  // ADMIN: GET ALL DISHES BY CATEGORY
  router.get(
    "/:restaurantId/admin/category/:categoryId",
    authorizeAdmin,
    validateRequest(categoryDishParamsSchema, "params"),
    validateRequest(dishQuerySchema, "query"),
    asQueryHandler<DishQueryDTO>(controller.getAllDishesByCategoryForAdmin),
  );

  // ADMIN: GET DISH BY ID
  router.get(
    "/:restaurantId/admin/:dishId",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    controller.getDishByIdForAdmin,
  );

  // ==========================================
  // ADMIN UPDATE OPERATIONS
  // ==========================================

  // ADMIN: UPDATE DISH
  router.patch(
    "/:restaurantId/:dishId",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    validateRequest(updateDishSchema, "body"),
    controller.updateDish,
  );

  // ADMIN: UPDATE DISH AVAILABILITY
  router.patch(
    "/:restaurantId/:dishId/availability",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    validateRequest(updateDishAvailabilitySchema, "body"),
    controller.updateDishAvailability,
  );

  // ADMIN: UPDATE DISH RECOMMENDATION
  router.patch(
    "/:restaurantId/:dishId/recommendation",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    validateRequest(updateDishRecommendationSchema, "body"),
    controller.updateDishRecommendation,
  );

  // ADMIN: UPDATE DISH SORT ORDER
  router.patch(
    "/:restaurantId/:dishId/sort-order",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    validateRequest(updateDishSortOrderSchema, "body"),
    controller.updateDishSortOrder,
  );

  // ==========================================
  // ADMIN BULK OPERATIONS
  // ==========================================

  // ADMIN: BULK UPDATE DISH SORT ORDER
  router.patch(
    "/:restaurantId/bulk/sort-order",
    authorizeAdmin,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(updateDishSortOrderSchema, "body"),
    controller.bulkUpdateDishSortOrder,
  );

  // ==========================================
  // ADMIN DELETE / RESTORE
  // ==========================================

  // ADMIN: SOFT DELETE DISH
  router.delete(
    "/:restaurantId/:dishId",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    controller.softDeleteDish,
  );

  // ADMIN: RESTORE DISH
  router.patch(
    "/:restaurantId/:dishId/restore",
    authorizeAdmin,
    validateRequest(dishParamsSchema, "params"),
    controller.restoreDish,
  );

  return router;
}

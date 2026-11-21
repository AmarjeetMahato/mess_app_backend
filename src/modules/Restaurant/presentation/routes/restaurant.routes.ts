import { Router, type RequestHandler } from "express";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { createRestaurantSchema } from "../../applications/dtos/request/create-restaurant.dto.js";
import {
  restaurantQuerySchema,
  restaurantParamsSchema,
  type RestaurantQueryDTO,
} from "../../applications/dtos/request/restaurant.dto.js";
import {
  updateRestaurantSchema,
  updateRestaurantOpenStatusSchema,
  updateRestaurantActiveStatusSchema,
} from "../../applications/dtos/request/update-restaurant.dto.js";
import type { RestaurantController } from "../controller/restaurant.controller.js";
import { asQueryHandler } from "../../../../shared/types/typed-handler.js";

export function createRestaurantRouter(
  controller: RestaurantController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All restaurant routes require authentication.
  router.use(authenticate);

  // ADMIN: GET ALL RESTAURANTS
  router.get(
    "/admin",
    authorizeAdmin,
    validateRequest(restaurantQuerySchema, "query"),
    asQueryHandler<RestaurantQueryDTO>(controller.getAllRestaurants),
  );

  // USER: CREATE RESTAURANT
  router.post(
    "/",
    validateRequest(createRestaurantSchema, "body"),
    controller.createRestaurant,
  );

  // USER: GET MY RESTAURANTS
  router.get("/my", controller.getMyRestaurants);

  // USER: GET MY DELETED RESTAURANTS
  router.get("/my/deleted", controller.getMyDeletedRestaurants);

  // USER: GET DELETED RESTAURANT BY ID
  router.get(
    "/:restaurantId/deleted",
    validateRequest(restaurantParamsSchema, "params"),
    controller.getDeletedRestaurantById,
  );

  // USER: RESTORE DELETED RESTAURANT
  router.patch(
    "/:restaurantId/restore",
    validateRequest(restaurantParamsSchema, "params"),
    controller.restoreRestaurant,
  );

  // ADMIN: PERMANENTLY DELETE RESTAURANT
  router.delete(
    "/:restaurantId/permanent",
    validateRequest(restaurantParamsSchema, "params"),
    authorizeAdmin,
    controller.permanentlyDeleteRestaurant,
  );

  // USER: SOFT DELETE RESTAURANT
  router.delete(
    "/:restaurantId",
    validateRequest(restaurantParamsSchema, "params"),
    controller.deleteRestaurant,
  );

  // USER: UPDATE RESTAURANT
  router.patch(
    "/:restaurantId",
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(updateRestaurantSchema, "body"),
    controller.updateRestaurant,
  );

  // USER: UPDATE RESTAURANT OPEN STATUS
  router.patch(
    "/:restaurantId/open-status",
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(updateRestaurantOpenStatusSchema, "body"),
    controller.updateRestaurantOpenStatus,
  );

  // ADMIN: UPDATE RESTAURANT ACTIVE STATUS
  router.patch(
    "/:restaurantId/active-status",
    authorizeAdmin,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(updateRestaurantActiveStatusSchema, "body"),
    controller.updateRestaurantActiveStatus,
  );

  // USER: GET RESTAURANT BY ID
  router.get(
    "/:restaurantId",
    validateRequest(restaurantParamsSchema, "params"),
    controller.getRestaurantById,
  );

  // PUBLIC-LIKE RESTAURANT LOOKUP (authentication currently required globally)
  router.get("/slug/:slug", controller.getRestaurantBySlug);

  return router;
}

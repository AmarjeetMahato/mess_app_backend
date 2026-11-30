import { Router, type RequestHandler } from "express";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import {
  extraItemIdsSchema,
  extraItemStockSchema,
} from "../../application/dtos/base/common.js";
import {
  createExtraItemSchema,
  extraItemBulkStockSchema,
  extraItemQuantitySchema,
} from "../../application/dtos/request/extra-item-create.dto.js";
import {
  restaurantExtraItemParamsSchema,
  extraItemParamsSchema,
  extraItemStatusSchema,
} from "../../application/dtos/request/extra-item-params.dto.js";
import { extraItemQuerySchema } from "../../application/dtos/request/extra-item-query.dto.js";
import { updateExtraItemSchema } from "../../application/dtos/request/extra-item-update.dto.js";
import type { ExtraItemController } from "../controllers/extraItem.controller.js";

export function createExtraItemRoutes(
  controller: ExtraItemController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All extra item routes require authentication.
  router.use(authenticate);

  const adminMiddleware: RequestHandler[] = [authorizeAdmin];

  // ==========================================
  // CUSTOMER ROUTES
  // ==========================================

  // GET ALL ACTIVE EXTRA ITEMS
  router.get(
    "/:restaurantId",
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    controller.getAllActiveExtraItems,
  );

  // GET EXTRA ITEM BY CATEGORY
  router.get(
    "/:restaurantId/category/:category",
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    controller.getExtraItemsByCategory,
  );

  // GET EXTRA ITEMS BY IDS
  router.post(
    "/:restaurantId/by-ids",
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemIdsSchema, "body"),
    controller.getExtraItemsByIds,
  );

  // GET EXTRA ITEM BY ID
  router.get(
    "/:restaurantId/:extraItemId",
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    controller.getExtraItemById,
  );

  // ==========================================
  // ADMIN ROUTES
  // ==========================================

  // CREATE EXTRA ITEM
  router.post(
    "/:restaurantId/admin",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(createExtraItemSchema, "body"),
    controller.createExtraItem,
  );

  // GET ALL EXTRA ITEMS (ADMIN)
  router.get(
    "/:restaurantId/admin",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemQuerySchema, "query"),
    controller.getAllExtraItems,
  );

  // GET EXTRA ITEM BY ID (ADMIN)
  router.get(
    "/:restaurantId/admin/:extraItemId",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    controller.getExtraItemByIdForAdmin,
  );

  // UPDATE EXTRA ITEM
  router.patch(
    "/:restaurantId/admin/:extraItemId",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    validateRequest(updateExtraItemSchema, "body"),
    controller.updateExtraItem,
  );

  // UPDATE EXTRA ITEM STATUS
  router.patch(
    "/:restaurantId/admin/:extraItemId/status",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    validateRequest(extraItemStatusSchema, "body"),
    controller.updateExtraItemStatus,
  );

  // ==========================================
  // STOCK MANAGEMENT ROUTES
  // ==========================================

  // UPDATE STOCK
  router.patch(
    "/:restaurantId/admin/:extraItemId/stock",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    validateRequest(extraItemStockSchema, "body"),
    controller.updateExtraItemStock,
  );

  // REDUCE STOCK
  router.patch(
    "/:restaurantId/admin/:extraItemId/stock/reduce",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    validateRequest(extraItemQuantitySchema, "body"),
    controller.reduceExtraItemStock,
  );

  // INCREASE STOCK
  router.patch(
    "/:restaurantId/admin/:extraItemId/stock/increase",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    validateRequest(extraItemQuantitySchema, "body"),
    controller.increaseExtraItemStock,
  );

  // BULK REDUCE STOCK
  router.patch(
    "/:restaurantId/admin/stock/reduce-bulk",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemBulkStockSchema, "body"),
    controller.reduceExtraItemStockBulk,
  );

  // ==========================================
  // SOFT DELETE / RESTORE
  // ==========================================

  // SOFT DELETE EXTRA ITEM
  router.delete(
    "/:restaurantId/admin/:extraItemId",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    controller.deleteExtraItem,
  );

  // RESTORE EXTRA ITEM
  router.patch(
    "/:restaurantId/admin/:extraItemId/restore",
    ...adminMiddleware,
    validateRequest(restaurantExtraItemParamsSchema, "params"),
    validateRequest(extraItemParamsSchema, "params"),
    controller.restoreExtraItem,
  );

  return router;
}

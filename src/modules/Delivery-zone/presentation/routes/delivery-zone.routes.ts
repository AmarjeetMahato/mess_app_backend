import { Router, type RequestHandler } from "express";
import type { DeliveryZoneController } from "../controllers/delivery-zone.controller.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { deliveryZoneParamsSchema } from "../../application/dto/requests/delievery-zone-params.dto.js";
import {
  createDeliveryZoneSchema,
  deliveryZoneStatusSchema,
  deliveryZoneLookupSchema,
} from "../../application/dto/requests/delivery-zone-create.dto.js";
import {
  deliveryZoneQuerySchema,
  type DeliveryZoneQueryDTO,
} from "../../application/dto/requests/delivery-zone-query.dto.js";
import { updateDeliveryZoneSchema } from "../../application/dto/requests/delivery-zone-update.dto.js";
import { authenticatedQueryHandler } from "../../../../shared/types/authenticated-query-handler.js";

export function createDeliveryZoneRouter(
  controller: DeliveryZoneController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // Admin authentication and authorization.
  const adminMiddleware: RequestHandler[] = [authenticate, authorizeAdmin];

  // ==========================================
  // ADMIN ROUTES
  // ==========================================

  // CREATE DELIVERY ZONE
  router.post(
    "/",
    ...adminMiddleware,
    validateRequest(createDeliveryZoneSchema, "body"),
    controller.createDeliveryZone,
  );

  // GET ALL DELIVERY ZONES (ADMIN)
  router.get(
    "/admin",
    ...adminMiddleware,
    validateRequest(deliveryZoneQuerySchema, "query"),
    authenticatedQueryHandler<Record<string, never>, DeliveryZoneQueryDTO>(
      controller.getAllDeliveryZones,
    ),
  );

  // GET DELIVERY ZONE BY CODE (ADMIN)
  router.get(
    "/admin/code/:code",
    ...adminMiddleware,
    controller.getDeliveryZoneByCode,
  );

  // GET DELIVERY ZONE BY ID (ADMIN)
  router.get(
    "/admin/:deliveryZoneId",
    ...adminMiddleware,
    validateRequest(deliveryZoneParamsSchema, "params"),
    controller.getDeliveryZoneById,
  );

  // UPDATE DELIVERY ZONE
  router.patch(
    "/admin/:deliveryZoneId",
    ...adminMiddleware,
    validateRequest(deliveryZoneParamsSchema, "params"),
    validateRequest(updateDeliveryZoneSchema, "body"),
    controller.updateDeliveryZone,
  );

  // UPDATE DELIVERY ZONE STATUS
  router.patch(
    "/admin/:deliveryZoneId/status",
    ...adminMiddleware,
    validateRequest(deliveryZoneParamsSchema, "params"),
    validateRequest(deliveryZoneStatusSchema, "body"),
    controller.updateDeliveryZoneStatus,
  );

  // SOFT DELETE DELIVERY ZONE
  router.delete(
    "/admin/:deliveryZoneId",
    ...adminMiddleware,
    validateRequest(deliveryZoneParamsSchema, "params"),
    controller.deleteDeliveryZone,
  );

  // RESTORE DELIVERY ZONE
  router.patch(
    "/admin/:deliveryZoneId/restore",
    ...adminMiddleware,
    validateRequest(deliveryZoneParamsSchema, "params"),
    controller.restoreDeliveryZone,
  );

  // ==========================================
  // CUSTOMER / PUBLIC ROUTES
  // ==========================================

  // GET ALL ACTIVE DELIVERY ZONES
  router.get("/", controller.getActiveDeliveryZones);

  // CHECK DELIVERY AVAILABILITY
  router.post(
    "/availability",
    validateRequest(deliveryZoneLookupSchema, "body"),
    controller.checkDeliveryAvailability,
  );

  return router;
}

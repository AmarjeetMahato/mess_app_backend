import { Router, type RequestHandler } from "express";
import type { DeliveryZoneController } from "../controllers/delivery-zone.controller.js";

export function createDeliveryZoneRouter(
  controller: DeliveryZoneController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All dish routes require authentication.
  router.use(authenticate);
}

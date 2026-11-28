import { Router, type RequestHandler } from "express";
import type { DeliveryPartnerController } from "../controllers/deliveryPartner.controller.js";

export function createDeliveryPartnerRouter(
  controller: DeliveryPartnerController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All dish routes require authentication.
  router.use(authenticate);
}

import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { DeliveryZoneModel } from "./infrastructure/models/delivery-zone.model.js";
import { DeliveryZoneRepository } from "./infrastructure/repository/delivery-zone.repository.js";
import { DeliveryZoneService } from "./application/services/delivery-zone.service.js";
import { DeliveryZoneController } from "./presentation/controllers/delivery-zone.controller.js";
import { createDeliveryZoneRouter } from "./presentation/routes/delivery-zone.routes.js";

export function createDeliveryZoneModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const deliveryZoneContainer = container.createChildContainer();

  // Register Mongoose model
  deliveryZoneContainer.registerInstance(
    TOKENS.DELIVERY_ZONE_MODEL,
    DeliveryZoneModel,
  );

  // Repository registration
  deliveryZoneContainer.register(TOKENS.DISH_REPOSITORY, {
    useClass: DeliveryZoneRepository,
  });

  // Service registration
  deliveryZoneContainer.register(TOKENS.DISH_SERVICE, {
    useClass: DeliveryZoneService,
  });

  // Resolve controller
  const controller = deliveryZoneContainer.resolve(DeliveryZoneController);

  // Create routes
  const router = createDeliveryZoneRouter(
    controller,
    authenticate,
    authorizeAdmin,
  );

  return { deliveryZoneRouter: router };
}

import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { createExtraItemRoutes } from "./presentation/routes/extraItem.routes.js";
import { ExtraItemController } from "./presentation/controllers/extraItem.controller.js";
import { DeliveryZoneModel } from "../Delivery-zone/infrastructure/models/delivery-zone.model.js";
import { ExtraItemService } from "./application/service/extraItem.service.js";
import { ExtraItemRepository } from "./infrastructure/repository/extraItem.repository.js";

export function createExtraItemModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const extraItemContainer = container.createChildContainer();

  // Register Mongoose model
  extraItemContainer.registerInstance(
    TOKENS.DELIVERY_ZONE_MODEL,
    DeliveryZoneModel,
  );

  // Repository registration
  extraItemContainer.register(TOKENS.EXTRAITEM_REPOSITORY, {
    useClass: ExtraItemRepository,
  });

  // Service registration
  extraItemContainer.register(TOKENS.EXTRAITEM_SERVICE, {
    useClass: ExtraItemService,
  });

  // Resolve controller
  const controller = extraItemContainer.resolve(ExtraItemController);

  // Create routes
  const router = createExtraItemRoutes(
    controller,
    authenticate,
    authorizeAdmin,
  );

  return { deliveryZoneRouter: router };
}

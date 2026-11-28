import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { DeliveryPartner } from "./infrastructure/persistence/deliveryPartner.model.js";
import { DeliveryPartnerController } from "./presentation/controllers/deliveryPartner.controller.js";
import { DeliveryPartnerService } from "./application/services/deliveryPartner.service.js";
import { createDeliveryPartnerRouter } from "./presentation/routes/deliveryPartner.routes.js";
import { DeliveryPartnerRepository } from "./infrastructure/repositories/delivery.repository.js";

export function createDeliveryPartnerModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const deliveryPartnerContainer = container.createChildContainer();

  // Register Mongoose model
  deliveryPartnerContainer.registerInstance(
    TOKENS.DELIVERY_PARTNER_MODEL,
    DeliveryPartner,
  );

  // Repository registration
  deliveryPartnerContainer.register(TOKENS.DELIVERY_PARTNER_REPOSITORY, {
    useClass: DeliveryPartnerRepository,
  });

  // Service registration
  deliveryPartnerContainer.register(TOKENS.DELIVERY_PARTNER_SERVICE, {
    useClass: DeliveryPartnerService,
  });

  // Resolve controller
  const controller = deliveryPartnerContainer.resolve(
    DeliveryPartnerController,
  );

  // Create routes
  const router = createDeliveryPartnerRouter(
    controller,
    authenticate,
    authorizeAdmin,
  );

  return { deliveryPartnerRouter: router };
}

import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { AddressService } from "./application/services/address.service.js";
import { AddressRepository } from "./infrastructure/repositories/address.repository.js";
import { AddressController } from "./presentation/controllers/address.controller.js";
import { createAddressRouter } from "./presentation/routes/address.route.js";
import { AddressModel } from "./infrastructure/persistence/address.model.js";
import type { RequestHandler } from "express";

export function createAddressModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const addressContainer = container.createChildContainer();

  // Register Mongoose model
  addressContainer.registerInstance(TOKENS.ADDRESS_MODEL, AddressModel);

  // Repository registration
  addressContainer.register(TOKENS.ADDRESS_REPOSITORY, {
    useClass: AddressRepository,
  });

  // Service registration
  addressContainer.register(TOKENS.ADDRESS_SERVICE, {
    useClass: AddressService,
  });

  // Resolve controller
  const controller = addressContainer.resolve(AddressController);

  // Create routes
  const router = createAddressRouter(controller, authenticate, authorizeAdmin);

  return { addressRouter: router };
}

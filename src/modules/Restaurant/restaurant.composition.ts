import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { RestaurantModel } from "./infrastructure/persistence/restaurant.model.js";
import { RestaurantRepository } from "./infrastructure/repository/restaurant.repository.js";
import { RestaurautService } from "./applications/service/restaurant.service.js";
import { RestaurantController } from "./presentation/controller/restaurant.controller.js";
import { createRestaurantRouter } from "./presentation/routes/restaurant.routes.js";

export function createAddressModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const restaurantContainer = container.createChildContainer();

  // Register Mongoose model
  restaurantContainer.registerInstance(
    TOKENS.RESTAURANT_MODEL,
    RestaurantModel,
  );

  // Repository registration
  restaurantContainer.register(TOKENS.RESTAURANT_REPOSITORY, {
    useClass: RestaurantRepository,
  });

  // Service registration
  restaurantContainer.register(TOKENS.RESTAURANT_SERVICE, {
    useClass: RestaurautService,
  });

  // Resolve controller
  const controller = restaurantContainer.resolve(RestaurantController);

  // Create routes
  const router = createRestaurantRouter(
    controller,
    authenticate,
    authorizeAdmin,
  );

  return { restaurantRouter: router };
}

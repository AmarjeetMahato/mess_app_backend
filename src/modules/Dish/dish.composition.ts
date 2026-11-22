import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { DishRepository } from "./infrastructure/repository/dish.repository.js";
import { DishService } from "./application/service/dist.service.js";
import { DishController } from "./presentation/controller/dish.controller.js";
import { createDishRouter } from "./presentation/routes/dish.routes.js";
import { DishModel } from "./infrastructure/persistence/dish.model.js";

export function createAddressModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const restaurantContainer = container.createChildContainer();

  // Register Mongoose model
  restaurantContainer.registerInstance(TOKENS.DISH_MODEL, DishModel);

  // Repository registration
  restaurantContainer.register(TOKENS.DISH_REPOSITORY, {
    useClass: DishRepository,
  });

  // Service registration
  restaurantContainer.register(TOKENS.DISH_SERVICE, {
    useClass: DishService,
  });

  // Resolve controller
  const controller = restaurantContainer.resolve(DishController);

  // Create routes
  const router = createDishRouter(controller, authenticate, authorizeAdmin);

  return { restaurantRouter: router };
}

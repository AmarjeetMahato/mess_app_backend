import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { CategoryController } from "./presentation/controllers/category.controller.js";
import { CategoryModel } from "./infrastructure/model/category.model.js";
import { TOKENS } from "../../shared/di/tokens.js";
import { CategoryRepository } from "./infrastructure/repositories/category.repository.js";
import { CategoryService } from "./application/services/category.service.js";
import { createCategoryRouter } from "./presentation/routes/category.route.js";

export function createAddressModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const categoryContainer = container.createChildContainer();

  // Register Mongoose model
  categoryContainer.registerInstance(TOKENS.CATEGORY_MODEL, CategoryModel);

  // Repository registration
  categoryContainer.register(TOKENS.CATEGORY_REPOSITORY, {
    useClass: CategoryRepository,
  });

  // Service registration
  categoryContainer.register(TOKENS.CATEGORY_SERVICE, {
    useClass: CategoryService,
  });

  // Resolve controller
  const controller = categoryContainer.resolve(CategoryController);

  // Create routes
  const router = createCategoryRouter(controller, authenticate, authorizeAdmin);

  return { restaurantRouter: router };
}

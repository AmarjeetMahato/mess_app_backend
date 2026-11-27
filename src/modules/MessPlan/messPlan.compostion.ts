import type { RequestHandler } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../shared/di/tokens.js";
import { MessPlanModel } from "./infrastructure/models/mess.model.js";
import { MessPlanService } from "./application/services/mess.service.js";
import { MessPlanRepository } from "./infrastructure/repositories/mess.repository.js";
import { MessPlanController } from "./presentation/controller/mess.controller.js";
import { createMessPlanRouter } from "./presentation/routes/mess.routes.js";

export function createMessPlanModule(
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const messPlanContainer = container.createChildContainer();

  // Register Mongoose model
  messPlanContainer.registerInstance(TOKENS.MESSPLAN_MODEL, MessPlanModel);

  // Repository registration
  messPlanContainer.register(TOKENS.MESSPLAN_REPOSITORY, {
    useClass: MessPlanRepository,
  });

  // Service registration
  messPlanContainer.register(TOKENS.MESSPLAN_SERVICE, {
    useClass: MessPlanService,
  });

  // Resolve controller
  const controller = messPlanContainer.resolve(MessPlanController);

  // Create routes
  const router = createMessPlanRouter(controller, authenticate, authorizeAdmin);

  return { messPlanRoute: router };
}

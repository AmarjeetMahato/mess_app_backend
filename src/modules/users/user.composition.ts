import { container } from "tsyringe";

import { TOKENS } from "../../shared/di/tokens.js";

import { UserRepository } from "./infrastructure/repositories/user.repository.js";
import { UserService } from "./application/services/user.service.js";
import { UserController } from "./presentation/controllers/user.controller.js";
import { createUserRouter } from "./presentation/routes/user.routes.js";

export function createUserModule() {
  const userContainer = container.createChildContainer();

  // Repository registration
  userContainer.register(TOKENS.USER_REPOSITORY, {
    useClass: UserRepository,
  });

  // Service registration
  userContainer.register(TOKENS.USER_SERVICE, {
    useClass: UserService,
  });

  // Resolve controller
  const controller = userContainer.resolve(UserController);

  // Create routes
  const router = createUserRouter(controller);

  return { userRouter: router };
}

import { Router } from "express";
import type { UserController } from "../controllers/user.controller.js";

export function createUserRouter(controller: UserController) {
  const router = Router();

  router.get("/", controller.getAllUsers);
  router.get("/:id", controller.getUserById);
  router.post("/", controller.createUser);

  return router;
}

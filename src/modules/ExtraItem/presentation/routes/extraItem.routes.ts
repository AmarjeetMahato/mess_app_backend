import { Router, type RequestHandler } from "express";
import { ExtraItemController } from "../controllers/extraItem.controller.js";

export function createExtraItemModule(
  controller: ExtraItemController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All dish routes require authentication.
  router.use(authenticate);
}

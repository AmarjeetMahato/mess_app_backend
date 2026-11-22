import { Router, type RequestHandler } from "express";
import type { DishController } from "../controller/dish.controller.js";

export function createDishRouter(
  controller: DishController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();
}

import { type RequestHandler, Router } from "express";
import z from "zod";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { createMessPlanSchema } from "../../application/dto/request/mess-plan-create.dto.js";
import {
  messPlanParamsSchema,
  messPlanPopularitySchema,
  messPlanStatusSchema,
  restaurantParamsSchema,
} from "../../application/dto/request/mess-plan-params.dto.js";
import { messPlanQuerySchema } from "../../application/dto/request/mess-plan-query.dto.js";
import { updateMessPlanSchema } from "../../application/dto/request/mess-plan-update.dto.js";
import type { MessPlanController } from "../controller/mess.controller.js";
import { authenticatedQueryHandler } from "../../../../shared/types/authenticated-query-handler.js";

export function createMessPlanRouter(
  controller: MessPlanController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // ==========================================
  // CUSTOMER QUERIES (PUBLIC)
  // ==========================================

  // CUSTOMER: GET ACTIVE MESS PLANS
  router.get(
    "/:restaurantId/active",
    validateRequest(restaurantParamsSchema, "params"),
    controller.getActiveMessPlans,
  );

  // CUSTOMER: GET MESS PLAN BY SLUG
  router.get(
    "/:restaurantId/slug/:slug",
    validateRequest(
      z
        .object({
          restaurantId: z.string().regex(/^[0-9a-fA-F]{24}$/),
          slug: z.string().trim().min(1),
        })
        .strict(),
      "params",
    ),
    controller.getMessPlanBySlug,
  );

  // CUSTOMER: GET MESS PLAN BY ID
  router.get(
    "/:restaurantId/:messPlanId",
    validateRequest(messPlanParamsSchema, "params"),
    controller.getUserMessPlanById,
  );

  // ==========================================
  // ADMIN ROUTES
  // ==========================================

  // All routes below require authentication and admin authorization.
  const adminMiddleware = [authenticate, authorizeAdmin];

  // ------------------------------------------
  // CREATE MESS PLAN
  // ------------------------------------------

  router.post(
    "/:restaurantId/admin",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(createMessPlanSchema, "body"),
    controller.createMessPlan,
  );

  // ------------------------------------------
  // GET ALL MESS PLANS (PAGINATED)
  // ------------------------------------------

  router.get(
    "/:restaurantId/admin",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(messPlanQuerySchema, "query"),
    authenticatedQueryHandler(controller.getAllMessPlans),
  );
  // ------------------------------------------
  // GET DELETED MESS PLANS
  // ------------------------------------------

  router.get(
    "/:restaurantId/admin/deleted",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    validateRequest(messPlanQuerySchema, "query"),
    authenticatedQueryHandler(controller.getDeletedMessPlans),
  );
  // ------------------------------------------
  // GET MESS PLAN STATISTICS
  // ------------------------------------------

  router.get(
    "/:restaurantId/admin/statistics",
    ...adminMiddleware,
    validateRequest(restaurantParamsSchema, "params"),
    controller.getMessPlanStatistics,
  );

  // ------------------------------------------
  // GET MESS PLAN BY ID (ADMIN)
  // ------------------------------------------

  router.get(
    "/:restaurantId/admin/:messPlanId",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    controller.getMessPlanById,
  );

  // ------------------------------------------
  // UPDATE MESS PLAN
  // ------------------------------------------

  router.patch(
    "/:restaurantId/admin/:messPlanId",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    validateRequest(updateMessPlanSchema, "body"),
    controller.updateMessPlan,
  );

  // ------------------------------------------
  // UPDATE MESS PLAN STATUS
  // ------------------------------------------

  router.patch(
    "/:restaurantId/admin/:messPlanId/status",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    validateRequest(messPlanStatusSchema, "body"),
    controller.updateMessPlanStatus,
  );

  // ------------------------------------------
  // UPDATE MESS PLAN POPULARITY
  // ------------------------------------------

  router.patch(
    "/:restaurantId/admin/:messPlanId/popularity",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    validateRequest(messPlanPopularitySchema, "body"),
    controller.updateMessPlanPopularity,
  );

  // ------------------------------------------
  // SOFT DELETE MESS PLAN
  // ------------------------------------------

  router.delete(
    "/:restaurantId/admin/:messPlanId",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    controller.deleteMessPlan,
  );

  // ------------------------------------------
  // RESTORE DELETED MESS PLAN
  // ------------------------------------------

  router.patch(
    "/:restaurantId/admin/:messPlanId/restore",
    ...adminMiddleware,
    validateRequest(messPlanParamsSchema, "params"),
    controller.restoreMessPlan,
  );

  return router;
}

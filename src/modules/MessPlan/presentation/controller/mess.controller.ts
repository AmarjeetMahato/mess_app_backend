import { inject, injectable } from "tsyringe";
import type { Request, Response, NextFunction } from "express";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type {
  AuthenticatedParamsRequest,
  AuthenticatedParamsQueryRequest,
} from "../../../../shared/types/authenticated-request.type.js";
import type { CreateMessPlanDTO } from "../../application/dto/request/mess-plan-create.dto.js";
import type { MessPlanQueryDTO } from "../../application/dto/request/mess-plan-query.dto.js";
import type { UpdateMessPlanDTO } from "../../application/dto/request/mess-plan-update.dto.js";
import type {
  IMessPlanService,
  MessPlanStatusDTO,
  MessPlanPopularityDTO,
} from "../../application/interfaces/service/mess-plan.service.interface.js";
import type {
  MessPlanRouteParams,
  MessPlanSlugParams,
  RestaurantRouteParams,
} from "../../application/dto/request/mess-plan-params.dto.js";

@injectable()
export class MessPlanController {
  constructor(
    @inject(TOKENS.MESSPLAN_SERVICE)
    private readonly messPlanService: IMessPlanService,
  ) {}

  // ------------------------------------------------
  // CREATE MESS PLAN (ADMIN)
  // ------------------------------------------------

  createMessPlan = async (
    req: AuthenticatedParamsRequest<RestaurantRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params.restaurantId;
      const createdBy = req.user.userId;

      const data = req.body as CreateMessPlanDTO;

      const plan = await this.messPlanService.createMessPlan(
        { restaurantId },
        createdBy,
        data,
      );

      res.status(201).json({
        success: true,
        message: "Mess plan created successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET MESS PLAN BY ID (ADMIN)
  // ------------------------------------------------

  getMessPlanById = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const plan = await this.messPlanService.getMessPlanById({
        restaurantId: req.params.restaurantId,
        messPlanId: req.params.messPlanId,
      });

      res.status(200).json({
        success: true,
        message: "Mess plan fetched successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET MESS PLAN BY ID (USER)
  // ------------------------------------------------

  getUserMessPlanById = async (
    req: Request<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const plan = await this.messPlanService.getUserMessPlanById({
        restaurantId: req.params.restaurantId,
        messPlanId: req.params.messPlanId,
      });

      res.status(200).json({
        success: true,
        message: "Mess plan fetched successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET MESS PLAN BY SLUG (USER)
  // ------------------------------------------------

  getMessPlanBySlug = async (
    req: Request<MessPlanSlugParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { restaurantId, slug } = req.params;

      const plan = await this.messPlanService.getMessPlanBySlug(
        restaurantId,
        slug,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan fetched successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET ALL MESS PLANS (ADMIN - PAGINATED)
  // ------------------------------------------------

  getAllMessPlans = async (
    req: AuthenticatedParamsQueryRequest<
      RestaurantRouteParams,
      MessPlanQueryDTO
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const plans = await this.messPlanService.getAllMessPlans(
        { restaurantId: req.params.restaurantId },
        req.query,
      );

      res.status(200).json({
        success: true,
        message: "Mess plans fetched successfully.",
        data: plans.plans,
        pagination: plans.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET ACTIVE MESS PLANS (USER)
  // ------------------------------------------------

  getActiveMessPlans = async (
    req: Request<RestaurantRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const plans = await this.messPlanService.getActiveMessPlans({
        restaurantId: req.params.restaurantId,
      });

      res.status(200).json({
        success: true,
        message: "Active mess plans fetched successfully.",
        data: plans,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // UPDATE MESS PLAN (ADMIN)
  // ------------------------------------------------

  updateMessPlan = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const updatedBy = req.user.userId;
      const data = req.body as UpdateMessPlanDTO;

      const plan = await this.messPlanService.updateMessPlan(
        {
          restaurantId: req.params.restaurantId,
          messPlanId: req.params.messPlanId,
        },
        updatedBy,
        data,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan updated successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // UPDATE MESS PLAN STATUS (ADMIN)
  // ------------------------------------------------

  updateMessPlanStatus = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const updatedBy = req.user.userId;
      const data = req.body as MessPlanStatusDTO;

      const plan = await this.messPlanService.updateMessPlanStatus(
        {
          restaurantId: req.params.restaurantId,
          messPlanId: req.params.messPlanId,
        },
        updatedBy,
        data,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan status updated successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // UPDATE MESS PLAN POPULARITY (ADMIN)
  // ------------------------------------------------

  updateMessPlanPopularity = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const updatedBy = req.user.userId;
      const data = req.body as MessPlanPopularityDTO;

      const plan = await this.messPlanService.updateMessPlanPopularity(
        {
          restaurantId: req.params.restaurantId,
          messPlanId: req.params.messPlanId,
        },
        updatedBy,
        data,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan popularity updated successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // DELETE MESS PLAN (ADMIN - SOFT DELETE)
  // ------------------------------------------------

  deleteMessPlan = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const deletedBy = req.user.userId;

      const plan = await this.messPlanService.deleteMessPlan(
        {
          restaurantId: req.params.restaurantId,
          messPlanId: req.params.messPlanId,
        },
        deletedBy,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan deleted successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // RESTORE MESS PLAN (ADMIN)
  // ------------------------------------------------

  restoreMessPlan = async (
    req: AuthenticatedParamsRequest<MessPlanRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restoredBy = req.user.userId;

      const plan = await this.messPlanService.restoreMessPlan(
        {
          restaurantId: req.params.restaurantId,
          messPlanId: req.params.messPlanId,
        },
        restoredBy,
      );

      res.status(200).json({
        success: true,
        message: "Mess plan restored successfully.",
        data: plan,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET DELETED MESS PLANS (ADMIN - PAGINATED)
  // ------------------------------------------------

  getDeletedMessPlans = async (
    req: AuthenticatedParamsQueryRequest<
      RestaurantRouteParams,
      MessPlanQueryDTO
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const plans = await this.messPlanService.getDeletedMessPlans(
        { restaurantId: req.params.restaurantId },
        req.query,
      );

      res.status(200).json({
        success: true,
        message: "Deleted mess plans fetched successfully.",
        data: plans.plans,
        pagination: plans.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  // ------------------------------------------------
  // GET MESS PLAN STATISTICS (ADMIN)
  // ------------------------------------------------

  getMessPlanStatistics = async (
    req: AuthenticatedParamsRequest<RestaurantRouteParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const statistics = await this.messPlanService.getMessPlanStatistics({
        restaurantId: req.params.restaurantId,
      });

      res.status(200).json({
        success: true,
        message: "Mess plan statistics fetched successfully.",
        data: statistics,
      });
    } catch (error) {
      next(error);
    }
  };
}

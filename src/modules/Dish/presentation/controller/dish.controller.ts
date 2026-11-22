import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDishService } from "../../application/interfaces/service/dish.service.interface.js";
import type { Request, Response, NextFunction } from "express";
import type {
  AuthenticatedParamsRequest,
  AuthenticatedQueryRequest,
  ParamsQueryRequest,
} from "../../../../shared/types/authenticated-request.type.js";
import type { DishQueryDTO } from "../../application/dtos/request/query-dish.dto.js";

@injectable()
export class DishController {
  constructor(
    @inject(TOKENS.DISH_SERVICE)
    private readonly dishService: IDishService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================

  createDish = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const createdBy = req.user.userId;

      const dish = await this.dishService.createDish(
        restaurantId,
        createdBy,
        req.body,
      );

      res.status(201).json({
        success: true,
        message: "Dish created successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // CUSTOMER QUERIES
  // ==========================================

  getDishById = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dish = await this.dishService.getDishById(
        req.params["restaurantId"] as string,
        req.params["dishId"] as string,
      );

      res.status(200).json({
        success: true,
        message: "Dish fetched successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  getDishBySlug = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dish = await this.dishService.getDishBySlug(
        req.params["restaurantId"] as string,
        {
          restaurantId: req.params["restaurantId"] as string,
          slug: req.params["slug"] as string,
        },
      );

      res.status(200).json({
        success: true,
        message: "Dish fetched successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  getAvailableDishes = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getAvailableDishes(
        req.params["restaurantId"] as string,
      );

      res.status(200).json({
        success: true,
        message: "Available dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  getAvailableDishesByCategory = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getAvailableDishesByCategory(
        req.params["restaurantId"] as string,
        {
          restaurantId: req.params["restaurantId"] as string,
          categoryId: req.params["categoryId"] as string,
        },
      );

      res.status(200).json({
        success: true,
        message: "Category dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  getFeaturedDishes = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getFeaturedDishes(
        req.params["restaurantId"] as string,
        req.query["limit"] ? Number(req.query["limit"]) : undefined,
      );

      res.status(200).json({
        success: true,
        message: "Featured dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  getPopularDishes = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getPopularDishes(
        req.params["restaurantId"] as string,
        req.query["limit"] ? Number(req.query["limit"]) : undefined,
      );

      res.status(200).json({
        success: true,
        message: "Popular dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN QUERIES
  // ==========================================

  getDishByIdForAdmin = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dish = await this.dishService.getDishByIdForAdmin({
        restaurantId: req.params["restaurantId"] as string,
        dishId: req.params["dishId"] as string,
      });

      res.status(200).json({
        success: true,
        message: "Dish fetched successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllDishesForAdmin = async (
    req: AuthenticatedQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getAllDishesForAdmin(
        req.params["restaurantId"] as string,
        req.query as unknown as DishQueryDTO,
      );

      res.status(200).json({
        success: true,
        message: "Dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllDishesByCategoryForAdmin = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const dishes = await this.dishService.getAllDishesByCategoryForAdmin(
        {
          restaurantId: req.params["restaurantId"] as string,
          categoryId: req.params["categoryId"] as string,
        },
        req.query as unknown as DishQueryDTO,
      );

      res.status(200).json({
        success: true,
        message: "Category dishes fetched successfully",
        data: dishes,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // UPDATE
  // ==========================================

  updateDish = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const dish = await this.dishService.updateDish(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Dish updated successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  updateDishAvailability = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const dish = await this.dishService.updateDishAvailability(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Dish availability updated successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  updateDishRecommendation = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const dish = await this.dishService.updateDishRecommendation(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Dish recommendation updated successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  updateDishSortOrder = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const dish = await this.dishService.updateDishSortOrder(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Dish sort order updated successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // BULK OPERATIONS
  // ==========================================

  bulkUpdateDishSortOrder = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const result = await this.dishService.bulkUpdateDishSortOrder(
        req.params["restaurantId"] as string,
        userId,
        req.body.items,
      );

      res.status(200).json({
        success: true,
        message: "Dish sort orders updated successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // DELETE / RESTORE
  // ==========================================

  softDeleteDish = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const result = await this.dishService.softDeleteDish(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
      );

      res.status(200).json({
        success: true,
        message: "Dish deleted successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  restoreDish = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user.userId as string;
      const dish = await this.dishService.restoreDish(
        {
          restaurantId: req.params["restaurantId"] as string,
          dishId: req.params["dishId"] as string,
        },
        userId,
      );

      res.status(200).json({
        success: true,
        message: "Dish restored successfully",
        data: dish,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ORDER / RATING OPERATIONS
  // ==========================================

  incrementTotalOrdered = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const result = await this.dishService.incrementTotalOrdered(
        req.params["restaurantId"] as string,
        req.params["dishId"] as string,
        req.body.quantity,
      );

      res.status(200).json({
        success: true,
        message: "Dish order count updated successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  updateRatingStats = async (
    req: ParamsQueryRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const result = await this.dishService.updateRatingStats(
        req.params["restaurantId"] as string,
        req.params["dishId"] as string,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Dish rating statistics updated successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}

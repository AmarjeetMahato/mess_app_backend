import { inject, injectable } from "tsyringe";
import type { Request, Response, NextFunction } from "express";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type {
  RestaurantParamsDTO,
  RestaurantQueryDTO,
} from "../../applications/dtos/request/restaurant.dto.js";
import type {
  UpdateRestaurantDTO,
  UpdateRestaurantOpenStatusDTO,
  UpdateRestaurantActiveStatusDTO,
} from "../../applications/dtos/request/update-restaurant.dto.js";
import type { IRestaurantService } from "../../applications/interfaces/service/restaurant.service.interface.js";
import type {
  AuthenticatedParamsRequest,
  AuthenticatedQueryRequest,
  AuthenticatedRequest,
} from "../../../../shared/types/authenticated-request.type.js";
import type { CreateRestaurantDTO } from "../../applications/dtos/request/create-restaurant.dto.js";

// Replace with your existing authenticated request type if available.

@injectable()
export class RestaurantController {
  constructor(
    @inject(TOKENS.RESTAURANT_SERVICE)
    private readonly restaurantService: IRestaurantService,
  ) {}

  /**
   * POST /restaurants
   * Create a restaurant.
   */
  createRestaurant = async (
    req: AuthenticatedRequest & {
      body: CreateRestaurantDTO;
    },
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant = await this.restaurantService.createRestaurant(
        req.body,
        req.user.userId,
      );

      res.status(201).json({
        success: true,
        message: "Restaurant created successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /restaurants/:restaurantId
   * Get restaurant by ID.
   */
  getRestaurantById = async (
    req: AuthenticatedParamsRequest<RestaurantParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant = await this.restaurantService.getRestaurantById(
        req.params,
      );

      res.status(200).json({
        success: true,
        message: "Restaurant fetched successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /restaurants/slug/:slug
   * Get restaurant by slug.
   */
  getRestaurantBySlug = async (
    req: AuthenticatedParamsRequest<{ slug: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant = await this.restaurantService.getRestaurantBySlug(
        req.params.slug,
      );

      res.status(200).json({
        success: true,
        message: "Restaurant fetched successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /restaurants/me
   * Get restaurants belonging to authenticated user.
   */
  getMyRestaurants = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurants = await this.restaurantService.getMyRestaurants(
        req.user.userId,
      );

      res.status(200).json({
        success: true,
        message: "Your restaurants fetched successfully",
        data: restaurants,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /restaurants
   * Get all restaurants with filters and pagination.
   */
  getAllRestaurants = async (
    req: AuthenticatedQueryRequest<RestaurantQueryDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurants = await this.restaurantService.getAllRestaurants(
        req.query,
      );

      res.status(200).json({
        success: true,
        message: "Restaurants fetched successfully",
        data: restaurants,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * PATCH /restaurants/:restaurantId
   * Update restaurant details.
   */
  updateRestaurant = async (
    req: AuthenticatedParamsRequest<RestaurantParamsDTO> & {
      body: UpdateRestaurantDTO;
    },
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant = await this.restaurantService.updateRestaurant(
        req.params,
        req.user.userId,
        req.body,
      );

      res.status(200).json({
        success: true,
        message: "Restaurant updated successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * PATCH /restaurants/:restaurantId/open-status
   * Update restaurant open/closed status.
   */
  updateRestaurantOpenStatus = async (
    req: AuthenticatedParamsRequest<RestaurantParamsDTO> & {
      body: UpdateRestaurantOpenStatusDTO;
    },
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant =
        await this.restaurantService.updateRestaurantOpenStatus(
          req.params,
          req.body,
        );

      res.status(200).json({
        success: true,
        message: "Restaurant open status updated successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * PATCH /restaurants/:restaurantId/active-status
   * Update restaurant active/inactive status.
   */
  updateRestaurantActiveStatus = async (
    req: AuthenticatedParamsRequest<RestaurantParamsDTO> & {
      body: UpdateRestaurantActiveStatusDTO;
    },
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurant =
        await this.restaurantService.updateRestaurantActiveStatus(
          req.params,
          req.body,
        );

      res.status(200).json({
        success: true,
        message: "Restaurant active status updated successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  };

  // Soft delete restaurant
  async deleteRestaurant(
    req: AuthenticatedParamsRequest<RestaurantParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      await this.restaurantService.deleteRestaurant(
        req.params,
        req.user.userId,
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // Restore deleted restaurant
  async restoreRestaurant(
    req: AuthenticatedParamsRequest<RestaurantParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const restaurant = await this.restaurantService.restoreRestaurant(
        req.params,
        req.user.userId,
      );

      res.status(200).json({
        success: true,
        message: "Restaurant restored successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  // Permanently delete restaurant
  async permanentlyDeleteRestaurant(
    req: AuthenticatedParamsRequest<RestaurantParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      await this.restaurantService.permanentlyDeleteRestaurant(
        req.params,
        req.user.userId,
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  // Get deleted restaurant by ID
  async getDeletedRestaurantById(
    req: AuthenticatedParamsRequest<RestaurantParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const restaurant = await this.restaurantService.getDeletedRestaurantById(
        req.params,
      );

      res.status(200).json({
        success: true,
        message: "Deleted restaurant fetched successfully",
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get owner's deleted restaurants
  async getMyDeletedRestaurants(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const restaurants = await this.restaurantService.getMyDeletedRestaurants(
        req.user.userId,
      );

      res.status(200).json({
        success: true,
        message: "Deleted restaurants fetched successfully",
        data: restaurants,
      });
    } catch (error) {
      next(error);
    }
  }
}

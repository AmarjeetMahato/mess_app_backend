import { inject, injectable } from "tsyringe";
import type { Response, NextFunction } from "express";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { AuthenticatedParamsRequest } from "../../../../shared/types/authenticated-request.type.js";
import type { CreateExtraItemDTO } from "../../application/dtos/request/extra-item-create.dto.js";
import type { ExtraItemStatusDTO } from "../../application/dtos/request/extra-item-params.dto.js";
import type { ExtraItemQueryDTO } from "../../application/dtos/request/extra-item-query.dto.js";
import type { UpdateExtraItemDTO } from "../../application/dtos/request/extra-item-update.dto.js";
import type { ExtraItemResponseDTO } from "../../application/dtos/response/extra-item.resposne.dto.js";
import type { IExtraItemService } from "../../application/interfaces/service/extraItem.service.interface.js";
import type { ExtraItemStockUpdate } from "../../domain/types/extra-item.types.js";

@injectable()
export class ExtraItemController {
  constructor(
    @inject(TOKENS.EXTRAITEM_SERVICE)
    private readonly extraItemService: IExtraItemService,
  ) {}

  // ==========================================
  // CREATE EXTRA ITEM
  // ==========================================

  createExtraItem = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const createdBy = req.user.userId;

      const extraItem = await this.extraItemService.createExtraItem(
        { restaurantId },
        createdBy,
        req.body as CreateExtraItemDTO,
      );

      res.status(201).json({
        success: true,
        message: "Extra item created successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // CUSTOMER OPERATIONS
  // ==========================================

  getExtraItemById = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;

      const extraItem = await this.extraItemService.getExtraItemById({
        restaurantId,
        extraItemId,
      });

      res.status(200).json({
        success: true,
        message: "Extra item retrieved successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllActiveExtraItems = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;

      const extraItems = await this.extraItemService.getAllActiveExtraItems({
        restaurantId,
      });

      res.status(200).json({
        success: true,
        message: "Extra items retrieved successfully",
        data: extraItems,
      });
    } catch (error) {
      next(error);
    }
  };

  getExtraItemsByCategory = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const category = req.params[
        "category"
      ] as ExtraItemResponseDTO["category"];

      const extraItems = await this.extraItemService.getExtraItemsByCategory(
        { restaurantId },
        category,
      );

      res.status(200).json({
        success: true,
        message: "Extra items retrieved successfully",
        data: extraItems,
      });
    } catch (error) {
      next(error);
    }
  };

  getExtraItemsByIds = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const { extraItemIds } = req.body as {
        extraItemIds: string[];
      };

      const extraItems = await this.extraItemService.getExtraItemsByIds(
        { restaurantId },
        extraItemIds,
      );

      res.status(200).json({
        success: true,
        message: "Extra items retrieved successfully",
        data: extraItems,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN OPERATIONS
  // ==========================================

  getAllExtraItems = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const query = req.query as unknown as ExtraItemQueryDTO;

      const result = await this.extraItemService.getAllExtraItems(
        { restaurantId },
        query,
      );

      res.status(200).json({
        success: true,
        message: "Extra items retrieved successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  getExtraItemByIdForAdmin = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;

      const extraItem = await this.extraItemService.getExtraItemByIdForAdmin({
        restaurantId,
        extraItemId,
      });

      res.status(200).json({
        success: true,
        message: "Extra item retrieved successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  updateExtraItem = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;

      const extraItem = await this.extraItemService.updateExtraItem(
        { restaurantId, extraItemId },
        updatedBy,
        req.body as UpdateExtraItemDTO,
      );

      res.status(200).json({
        success: true,
        message: "Extra item updated successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  updateExtraItemStatus = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;

      const extraItem = await this.extraItemService.updateExtraItemStatus(
        { restaurantId, extraItemId },
        updatedBy,
        req.body as ExtraItemStatusDTO,
      );

      res.status(200).json({
        success: true,
        message: "Extra item status updated successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // STOCK OPERATIONS
  // ==========================================

  updateExtraItemStock = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;
      const { stock } = req.body as { stock: number };

      const extraItem = await this.extraItemService.updateExtraItemStock(
        { restaurantId, extraItemId },
        updatedBy,
        stock,
      );

      res.status(200).json({
        success: true,
        message: "Extra item stock updated successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  reduceExtraItemStock = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;
      const { quantity } = req.body as { quantity: number };

      const extraItem = await this.extraItemService.reduceExtraItemStock(
        { restaurantId, extraItemId },
        updatedBy,
        quantity,
      );

      res.status(200).json({
        success: true,
        message: "Extra item stock reduced successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  increaseExtraItemStock = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;
      const { quantity } = req.body as { quantity: number };

      const extraItem = await this.extraItemService.increaseExtraItemStock(
        { restaurantId, extraItemId },
        updatedBy,
        quantity,
      );

      res.status(200).json({
        success: true,
        message: "Extra item stock increased successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  reduceExtraItemStockBulk = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const updatedBy = req.user.userId;
      const { items } = req.body as {
        items: ExtraItemStockUpdate[];
      };

      await this.extraItemService.reduceExtraItemStockBulk(
        { restaurantId },
        updatedBy,
        items,
      );

      res.status(200).json({
        success: true,
        message: "Extra item stocks reduced successfully",
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // SOFT DELETE / RESTORE
  // ==========================================

  deleteExtraItem = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const deletedBy = req.user.userId;

      const extraItem = await this.extraItemService.deleteExtraItem(
        { restaurantId, extraItemId },
        deletedBy,
      );

      res.status(200).json({
        success: true,
        message: "Extra item deleted successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };

  restoreExtraItem = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const restaurantId = req.params["restaurantId"] as string;
      const extraItemId = req.params["extraItemId"] as string;
      const updatedBy = req.user.userId;

      const extraItem = await this.extraItemService.restoreExtraItem(
        { restaurantId, extraItemId },
        updatedBy,
      );

      res.status(200).json({
        success: true,
        message: "Extra item restored successfully",
        data: extraItem,
      });
    } catch (error) {
      next(error);
    }
  };
}

import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryZoneService } from "../../application/interfaces/services/delivery-zone.service.interface.js";
import type { Request, Response, NextFunction } from "express";
import type {
  AuthenticatedParamsRequest,
  AuthenticatedParamsQueryRequest,
} from "../../../../shared/types/authenticated-request.type.js";
import type { DeliveryZoneParamsDTO } from "../../application/dto/requests/delievery-zone-params.dto.js";
import type {
  CreateDeliveryZoneDTO,
  DeliveryZoneLookupDTO,
  DeliveryZoneStatusDTO,
} from "../../application/dto/requests/delivery-zone-create.dto.js";
import type { DeliveryZoneQueryDTO } from "../../application/dto/requests/delivery-zone-query.dto.js";
import type { UpdateDeliveryZoneDTO } from "../../application/dto/requests/delivery-zone-update.dto.js";

@injectable()
export class DeliveryZoneController {
  constructor(
    @inject(TOKENS.DELIVERY_ZONE_SERVICE)
    private readonly deliveryZoneService: IDeliveryZoneService,
  ) {}

  // ==========================================
  // ADMIN - CREATE DELIVERY ZONE
  // ==========================================

  createDeliveryZone = async (
    req: AuthenticatedParamsRequest<Record<string, never>>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const createdBy = req.user.userId;

      const deliveryZone = await this.deliveryZoneService.createDeliveryZone(
        createdBy,
        req.body as CreateDeliveryZoneDTO,
      );

      res.status(201).json({
        success: true,
        message: "Delivery zone created successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET DELIVERY ZONE BY ID
  // ==========================================

  getDeliveryZoneById = async (
    req: AuthenticatedParamsRequest<DeliveryZoneParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const deliveryZone = await this.deliveryZoneService.getDeliveryZoneById(
        req.params,
      );

      res.status(200).json({
        success: true,
        message: "Delivery zone retrieved successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET DELIVERY ZONE BY CODE
  // ==========================================

  getDeliveryZoneByCode = async (
    req: Request<{ code: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { code } = req.params;

      const deliveryZone =
        await this.deliveryZoneService.getDeliveryZoneByCode(code);

      res.status(200).json({
        success: true,
        message: "Delivery zone retrieved successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - GET ALL DELIVERY ZONES
  // ==========================================

  getAllDeliveryZones = async (
    req: AuthenticatedParamsQueryRequest<
      Record<string, never>,
      DeliveryZoneQueryDTO
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const deliveryZones = await this.deliveryZoneService.getAllDeliveryZones(
        req.query,
      );

      res.status(200).json({
        success: true,
        message: "Delivery zones retrieved successfully",
        data: deliveryZones.items,
        pagination: deliveryZones.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // CUSTOMER - GET ALL ACTIVE DELIVERY ZONES
  // ==========================================

  getActiveDeliveryZones = async (
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const deliveryZones =
        await this.deliveryZoneService.getActiveDeliveryZones();

      res.status(200).json({
        success: true,
        message: "Active delivery zones retrieved successfully",
        data: deliveryZones,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // CUSTOMER - CHECK DELIVERY AVAILABILITY
  // ==========================================

  checkDeliveryAvailability = async (
    req: Request<Record<string, never>, unknown, DeliveryZoneLookupDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const availability =
        await this.deliveryZoneService.checkDeliveryAvailability(req.body);

      res.status(200).json({
        success: true,
        message: availability.isServiceable
          ? "Delivery is available in your area"
          : "Delivery is not available in your area",
        data: availability,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - UPDATE DELIVERY ZONE
  // ==========================================

  updateDeliveryZone = async (
    req: AuthenticatedParamsRequest<DeliveryZoneParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { deliveryZoneId } = req.params;
      const updatedBy = req.user.userId;

      const deliveryZone = await this.deliveryZoneService.updateDeliveryZone(
        { deliveryZoneId },
        updatedBy,
        req.body as UpdateDeliveryZoneDTO,
      );

      res.status(200).json({
        success: true,
        message: "Delivery zone updated successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - UPDATE DELIVERY ZONE STATUS
  // ==========================================

  updateDeliveryZoneStatus = async (
    req: AuthenticatedParamsRequest<DeliveryZoneParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { deliveryZoneId } = req.params;
      const updatedBy = req.user.userId;

      const deliveryZone =
        await this.deliveryZoneService.updateDeliveryZoneStatus(
          { deliveryZoneId },
          updatedBy,
          req.body as DeliveryZoneStatusDTO,
        );

      res.status(200).json({
        success: true,
        message: "Delivery zone status updated successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - DELETE DELIVERY ZONE
  // ==========================================

  deleteDeliveryZone = async (
    req: AuthenticatedParamsRequest<DeliveryZoneParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { deliveryZoneId } = req.params;
      const deletedBy = req.user.userId;

      const deliveryZone = await this.deliveryZoneService.deleteDeliveryZone(
        { deliveryZoneId },
        deletedBy,
      );

      res.status(200).json({
        success: true,
        message: "Delivery zone deleted successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };

  // ==========================================
  // ADMIN - RESTORE DELIVERY ZONE
  // ==========================================

  restoreDeliveryZone = async (
    req: AuthenticatedParamsRequest<DeliveryZoneParamsDTO>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { deliveryZoneId } = req.params;
      const updatedBy = req.user.userId;

      const deliveryZone = await this.deliveryZoneService.restoreDeliveryZone(
        { deliveryZoneId },
        updatedBy,
      );

      res.status(200).json({
        success: true,
        message: "Delivery zone restored successfully",
        data: deliveryZone,
      });
    } catch (error) {
      next(error);
    }
  };
}

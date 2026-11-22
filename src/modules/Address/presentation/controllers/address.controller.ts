import type { Request, Response, NextFunction } from "express";
import { inject, injectable } from "tsyringe";

import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IAddressService } from "../../application/interfaces/service/address.service.interface.js";
import type { CreateAddressDTO } from "../../application/dto/requests/create-address.dto.js";
import type { UpdateAddressDTO } from "../../application/dto/requests/update-address.dto.js";
import type { AddressQuery } from "../../domain/types/address.repository.types.js";
import type {
  AuthenticatedRequest,
  AuthenticatedParamsRequest,
} from "../../../../shared/types/authenticated-request.type.js";

@injectable()
export class AddressController {
  constructor(
    @inject(TOKENS.ADDRESS_SERVICE)
    private readonly addressService: IAddressService,
  ) {}

  // USER: CREATE ADDRESS
  createAddress = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;

      const address = await this.addressService.createAddress(
        userId,
        req.body as CreateAddressDTO,
      );

      res.status(201).json({
        success: true,
        message: "Address created successfully",
        data: address,
      });
    } catch (error) {
      next(error);
    }
  };

  // USER: GET ADDRESS BY ID
  getAddressById = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;
      const addressId = req.params["addressId"] as string;

      const address = await this.addressService.getAddressById(
        addressId,
        userId,
      );

      res.status(200).json({
        success: true,
        message: "Address retrieved successfully",
        data: address,
      });
    } catch (error) {
      next(error);
    }
  };

  // USER: GET ALL USER ADDRESSES
  getUserAddresses = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;

      const addresses = await this.addressService.getUserAddresses(userId);

      res.status(200).json({
        success: true,
        message: "Addresses retrieved successfully",
        data: addresses,
      });
    } catch (error) {
      next(error);
    }
  };

  // ADMIN: GET ALL ADDRESSES
  // ADMIN: GET ALL ADDRESSES
  getAllAddresses = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const query: AddressQuery = {
        page: Number(req.query["page"]) || 1,
        limit: Number(req.query["limit"]) || 10,

        ...(typeof req.query["search"] === "string"
          ? { search: req.query["search"] }
          : {}),

        ...(typeof req.query["userId"] === "string"
          ? { userId: req.query["userId"] }
          : {}),

        ...(typeof req.query["zoneCode"] === "string"
          ? { zoneCode: req.query["zoneCode"] }
          : {}),

        ...(typeof req.query["city"] === "string"
          ? { city: req.query["city"] }
          : {}),

        ...(typeof req.query["isActive"] === "string"
          ? { isActive: req.query["isActive"] === "true" }
          : {}),

        ...(typeof req.query["isDefault"] === "string"
          ? { isDefault: req.query["isDefault"] === "true" }
          : {}),
      };

      const result = await this.addressService.getAllAddresses(query);

      res.status(200).json({
        success: true,
        message: "Addresses retrieved successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  // USER: UPDATE ADDRESS
  updateAddress = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;
      const addressId = req.params["addressId"] as string;

      const address = await this.addressService.updateAddress(
        addressId,
        userId,
        req.body as UpdateAddressDTO,
      );

      res.status(200).json({
        success: true,
        message: "Address updated successfully",
        data: address,
      });
    } catch (error) {
      next(error);
    }
  };

  // USER: SET DEFAULT ADDRESS
  setDefaultAddress = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;
      const addressId = req.params["addressId"] as string;

      const address = await this.addressService.setDefaultAddress(
        addressId,
        userId,
      );

      res.status(200).json({
        success: true,
        message: "Default address updated successfully",
        data: address,
      });
    } catch (error) {
      next(error);
    }
  };

  // USER: DELETE ADDRESS
  deleteAddress = async (
    req: AuthenticatedParamsRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.user;
      const addressId = req.params["addressId"] as string;

      await this.addressService.deleteAddress(addressId, userId);

      res.status(200).json({
        success: true,
        message: "Address deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  };
}

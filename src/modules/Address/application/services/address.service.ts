import { inject, injectable } from "tsyringe";

import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IAddressService } from "../interfaces/service/address.service.interface.js";
import type { IAddressRepository } from "../interfaces/repository/address.repository.interface.js";
import type { IDeliveryZoneService } from "../../../Delivery-zone/application/interfaces/services/delivery-zone.service.interface.js";
import type {
  AddressQuery,
  PaginatedAdminAddressResponse,
  PaginatedAddresses,
} from "../../domain/types/address.repository.types.js";
import type { CreateAddressDTO } from "../dto/requests/create-address.dto.js";
import type { UpdateAddressDTO } from "../dto/requests/update-address.dto.js";
import type { UserAddressResponse } from "../dto/responses/user-address.response.js";
import { AddressMapper } from "../../infrastructure/mappers/address.mapper.js";

@injectable()
export class AddressService implements IAddressService {
  constructor(
    @inject(TOKENS.ADDRESS_REPOSITORY)
    private readonly addressRepository: IAddressRepository,

    @inject(TOKENS.DELIVERY_ZONE_SERVICE)
    private readonly deliveryZoneService: IDeliveryZoneService,
  ) {}

  // CREATE ADDRESS
  async createAddress(
    userId: string,
    data: CreateAddressDTO,
  ): Promise<UserAddressResponse> {
    const zoneCode = await this.resolveZoneCode(
      data.postalCode,
      data.latitude,
      data.longitude,
    );

    const { latitude, longitude, ...addressData } = data;

    const address = await this.addressRepository.create({
      ...addressData,
      userId,
      zoneCode,
      isActive: true,
      ...(latitude !== undefined && { latitude }),
      ...(longitude !== undefined && { longitude }),
    });

    // If explicitly requested, make this the user's default address.
    if (data.isDefault) {
      const defaultAddress = await this.addressRepository.setDefaultAddress(
        address.id,
        userId,
      );

      if (!defaultAddress) {
        throw new Error("Unable to set the default address.");
      }

      return AddressMapper.toUserResponse(defaultAddress);
    }

    return AddressMapper.toUserResponse(address);
  }

  // GET ADDRESS BY ID
  async getAddressById(
    addressId: string,
    userId: string,
  ): Promise<UserAddressResponse> {
    const address = await this.addressRepository.findByIdAndUserId(
      addressId,
      userId,
    );

    if (!address || !address.isActive || address.deletedAt !== null) {
      throw new Error("Address not found.");
    }

    return AddressMapper.toUserResponse(address);
  }

  // GET ALL ADDRESSES FOR A USER
  async getUserAddresses(userId: string): Promise<UserAddressResponse[]> {
    const addresses = await this.addressRepository.findByUserId(userId);

    return addresses
      .filter((address) => address.isActive && address.deletedAt === null)
      .map((address) => AddressMapper.toUserResponse(address));
  }

  // ADMIN: GET ALL ADDRESSES
  async getAllAddresses(
    query: AddressQuery,
  ): Promise<PaginatedAdminAddressResponse> {
    const result: PaginatedAddresses =
      await this.addressRepository.findAll(query);

    return {
      items: result.items
        .filter((address) => address.isActive && address.deletedAt === null)
        .map((address) => AddressMapper.toAdminResponse(address)),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }

  // UPDATE ADDRESS
  async updateAddress(
    addressId: string,
    userId: string,
    data: UpdateAddressDTO,
  ): Promise<UserAddressResponse> {
    const { isDefault, ...updateData } = data;

    const locationChanged =
      updateData.postalCode !== undefined ||
      updateData.latitude !== undefined ||
      updateData.longitude !== undefined;

    let zoneCode: string | undefined;

    if (locationChanged) {
      const existingAddress = await this.addressRepository.findByIdAndUserId(
        addressId,
        userId,
      );

      this.ensureActiveAddress(existingAddress);

      const postalCode = updateData.postalCode ?? existingAddress.postalCode;

      const latitude = updateData.latitude ?? existingAddress.latitude;

      const longitude = updateData.longitude ?? existingAddress.longitude;

      zoneCode = await this.resolveZoneCode(postalCode, latitude, longitude);
    }

    const cleanUpdateData = Object.fromEntries(
      Object.entries(updateData).filter(([, value]) => value !== undefined),
    );

    const updatedAddress = await this.addressRepository.updateByIdAndUserId(
      addressId,
      userId,
      {
        ...cleanUpdateData,
        ...(zoneCode !== undefined && { zoneCode }),
      },
    );

    if (!updatedAddress) {
      throw new Error("Address not found.");
    }

    // Default selection must use the repository's transactional operation.
    if (isDefault === true) {
      const defaultAddress = await this.addressRepository.setDefaultAddress(
        addressId,
        userId,
      );

      if (!defaultAddress) {
        throw new Error("Unable to set the default address.");
      }

      return AddressMapper.toUserResponse(defaultAddress);
    }

    return AddressMapper.toUserResponse(updatedAddress);
  }

  // SET DEFAULT ADDRESS
  async setDefaultAddress(
    addressId: string,
    userId: string,
  ): Promise<UserAddressResponse> {
    const address = await this.addressRepository.setDefaultAddress(
      addressId,
      userId,
    );

    if (!address) {
      throw new Error("Address not found or not available.");
    }

    return AddressMapper.toUserResponse(address);
  }

  // SOFT DELETE ADDRESS
  async deleteAddress(addressId: string, userId: string): Promise<void> {
    const deleted = await this.addressRepository.softDeleteByIdAndUserId(
      addressId,
      userId,
      userId,
    );

    if (!deleted) {
      throw new Error("Address not found or already deleted.");
    }
  }

  // DELIVERY ZONE RESOLUTION
  private async resolveZoneCode(
    postalCode: string,
    latitude?: number,
    longitude?: number,
  ): Promise<string> {
    const zone = await this.deliveryZoneService.resolveZone({
      postalCode,
      ...(latitude !== undefined && { latitude }),
      ...(longitude !== undefined && { longitude }),
    });

    if (!zone || !zone.isActive || zone.deletedAt !== null) {
      throw new Error("Delivery is not available at this address.");
    }

    return zone.code;
  }

  // ADDRESS VALIDATION
  private ensureActiveAddress(
    address: Awaited<ReturnType<IAddressRepository["findByIdAndUserId"]>>,
  ): asserts address is NonNullable<typeof address> {
    if (!address || !address.isActive || address.deletedAt !== null) {
      throw new Error("Address not found.");
    }
  }
}

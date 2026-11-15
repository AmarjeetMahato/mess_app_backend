import type { AddressEntity } from "../../../domain/entities/address.entity.js";
import type {
  AddressCreateInput,
  AddressQuery,
  PaginatedAddresses,
  AddressUpdateInput,
  AdminAddressUpdateInput,
} from "../../../domain/types/address.repository.types.js";

export interface IAddressRepository {
  // CREATE
  create(data: AddressCreateInput): Promise<AddressEntity>;

  // USER - READ
  findByIdAndUserId(
    addressId: string,
    userId: string,
  ): Promise<AddressEntity | null>;

  findByUserId(userId: string): Promise<AddressEntity[]>;

  // ADMIN - READ
  findById(addressId: string): Promise<AddressEntity | null>;

  findAll(query: AddressQuery): Promise<PaginatedAddresses>;

  // USER - UPDATE
  updateByIdAndUserId(
    addressId: string,
    userId: string,
    data: AddressUpdateInput,
  ): Promise<AddressEntity | null>;

  // ADMIN - UPDATE
  updateById(
    addressId: string,
    data: AdminAddressUpdateInput,
  ): Promise<AddressEntity | null>;

  // DEFAULT ADDRESS
  setDefaultAddress(
    addressId: string,
    userId: string,
  ): Promise<AddressEntity | null>;

  // USER - SOFT DELETE
  softDeleteByIdAndUserId(
    addressId: string,
    userId: string,
    deletedBy: string,
  ): Promise<boolean>;

  // ADMIN - SOFT DELETE
  softDeleteById(addressId: string): Promise<boolean>;
}

import type {
  AddressQuery,
  PaginatedAddresses,
  PaginatedAdminAddressResponse,
} from "../../../domain/types/address.repository.types.js";
import type { CreateAddressDTO } from "../../dto/requests/create-address.dto.js";
import type { UpdateAddressDTO } from "../../dto/requests/update-address.dto.js";
import type { UserAddressResponse } from "../../dto/responses/user-address.response.js";

export interface IAddressService {
  createAddress(
    userId: string,
    data: CreateAddressDTO,
  ): Promise<UserAddressResponse>;

  getAddressById(
    addressId: string,
    userId: string,
  ): Promise<UserAddressResponse>;

  getUserAddresses(userId: string): Promise<UserAddressResponse[]>;

  getAllAddresses(query: AddressQuery): Promise<PaginatedAdminAddressResponse>;

  updateAddress(
    addressId: string,
    userId: string,
    data: UpdateAddressDTO,
  ): Promise<UserAddressResponse>;

  setDefaultAddress(
    addressId: string,
    userId: string,
  ): Promise<UserAddressResponse>;

  deleteAddress(addressId: string, userId: string): Promise<void>;
}

import type { AdminAddressResponse } from "../../application/dto/responses/admin-address.response.js";
import type { AddressLabel } from "../entities/address.entity.interface.js";
import { AddressEntity } from "../entities/address.entity.js";

export interface AddressCreateInput {
  userId: string;

  label: AddressLabel;

  receiverName: string;
  receiverPhone: string;

  addressLine1: string;
  addressLine2: string;
  hostel: string;
  room: string;
  landmark: string;

  city: string;
  state: string;
  postalCode: string;
  country: string;

  latitude?: number;
  longitude?: number;

  zoneCode: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface AddressUpdateInput {
  label?: AddressLabel;

  receiverName?: string;
  receiverPhone?: string;

  addressLine1?: string;
  addressLine2?: string;
  hostel?: string;
  room?: string;
  landmark?: string;

  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;

  latitude?: number;
  longitude?: number;

  isDefault?: boolean;
  zoneCode?: string;
}

export interface AdminAddressUpdateInput extends Partial<AddressCreateInput> {
  userId?: never;
}

// Admin listing filters
export interface AddressQuery {
  page: number;
  limit: number;

  search?: string;
  userId?: string;
  zoneCode?: string;
  city?: string;
  isActive?: boolean;
  isDefault?: boolean;
}

// Pagination response
export interface PaginatedAddresses {
  items: AddressEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedAdminAddressResponse {
  items: AdminAddressResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

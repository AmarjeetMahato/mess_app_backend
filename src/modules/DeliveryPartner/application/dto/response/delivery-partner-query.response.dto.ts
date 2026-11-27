import type { DeliveryPartnerAdminResponseDTO } from "./delivery-partner-admin.response.dto.js";
import type { DeliveryPartnerUserResponseDTO } from "./delivery-partner-user.response.dto.js";
import type { DeliveryPartnerResponseDTO } from "./delivery-partner.response.dto.js";

export interface PaginationResponseDTO {
  currentPage: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminDeliveryPartnerListResponseDTO {
  items: DeliveryPartnerAdminResponseDTO[];
  pagination: PaginationResponseDTO;
}

export interface AvailableDeliveryPartnerListResponseDTO {
  items: DeliveryPartnerUserResponseDTO[];
  pagination: PaginationResponseDTO;
}

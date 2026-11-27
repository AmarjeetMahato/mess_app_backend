import type { DeliveryPartnerAdminResponseDTO } from "./delivery-partner-admin.response.dto.js";
import type { DeliveryPartnerResponseDTO } from "./delivery-partner.response.dto.js";

export interface PaginationMetaDTO {
  currentPage: number;
  limit: number;
  totalItems: number;
  totalPages: number;

  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminDeliveryPartnerListResponseDTO {
  items: DeliveryPartnerAdminResponseDTO[];
  pagination: PaginationMetaDTO;
}

export interface AvailableDeliveryPartnerListResponseDTO {
  items: DeliveryPartnerResponseDTO[];
  pagination: PaginationMetaDTO;
}

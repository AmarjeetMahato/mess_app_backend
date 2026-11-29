// -----------------------------------------
// RESPONSE DTO TYPES
// -----------------------------------------

export interface ExtraItemResponseDTO {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  isActive: boolean;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface ExtraItemAdminResponseDTO extends ExtraItemResponseDTO {
  restaurantId: string;

  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;
  deletedAt: string | null;
  isDeleted: boolean;
}

export interface ExtraItemPaginationDTO {
  currentPage: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ExtraItemListResponseDTO {
  items: ExtraItemAdminResponseDTO[];
  pagination: ExtraItemPaginationDTO;
}

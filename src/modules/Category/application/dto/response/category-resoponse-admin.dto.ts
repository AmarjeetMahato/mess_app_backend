// Admin response
export interface AdminCategoryResponseDTO {
  id: string;
  restaurantId: string;

  name: string;
  slug: string;
  description: string;
  imageUrl: string;

  sortOrder: number;
  isActive: boolean;

  // Soft delete
  isDeleted: boolean;
  deletedAt: Date | null;

  // Audit metadata
  createdBy: string;
  updatedBy: string | null;

  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedAdminCategoryResponseDTO {
  items: AdminCategoryResponseDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

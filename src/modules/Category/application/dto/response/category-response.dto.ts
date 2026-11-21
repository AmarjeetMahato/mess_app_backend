export interface CategoryResponseDTO {
  id: string;
  restaurantId: string;

  name: string;
  slug: string;
  description: string;
  imageUrl: string;

  sortOrder: number;
  isActive: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedCategoryResponseDTO {
  items: CategoryResponseDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

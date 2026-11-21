export interface RestaurantResponseDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  ownerId: string;
  phone: string;
  address: string;
  zoneCodes: string[];
  isOpen: boolean;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  avgPrepMinutes: number;
  deliveryFee: number;
  minOrderValue: number;
  ratingAvg: number;
  ratingCount: number;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RestaurantAdminResponseDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  ownerId: string;
  phone: string;
  address: string;
  zoneCodes: string[];
  isOpen: boolean;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  avgPrepMinutes: number;
  deliveryFee: number;
  minOrderValue: number;
  ratingAvg: number;
  ratingCount: number;
  imageUrl: string;
  isDeleted: boolean;
  deletedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

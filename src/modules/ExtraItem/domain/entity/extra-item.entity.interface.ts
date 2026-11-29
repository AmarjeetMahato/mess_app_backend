export type ExtraItemCategory =
  "General" | "Roti" | "Sweet" | "Beverage" | "Side" | "Dessert";

export interface ExtraItemEntityProps {
  id: string;
  restaurantId: string;

  name: string;
  price: number;
  imageUrl: string;
  category: ExtraItemCategory;

  isActive: boolean;
  stock: number; // -1 means unlimited stock

  // Audit fields
  createdBy: string;
  updatedBy: string | null;
  deletedBy: string | null;
  deletedAt: Date | null;
  isDeleted: boolean;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------
// EXTRA ITEM REPOSITORY
// -----------------------------------------

import type { ExtraItemEntity } from "../../../domain/entity/extraItem.entity.js";
import type {
  ExtraItemRepositoryQuery,
  ExtraItemRepositoryResult,
  ExtraItemStockUpdate,
} from "../../../domain/types/extra-item.types.js";
import type { ExtraItemUpdateData } from "../../../infrastructure/mappers/extra-item-request.mapper.js";

export interface IExtraItemRepository {
  // CREATE
  create(extraItem: ExtraItemEntity): Promise<ExtraItemEntity>;

  // FIND BY ID
  findById(
    restaurantId: string,
    extraItemId: string,
  ): Promise<ExtraItemEntity | null>;

  // FIND ALL ITEMS FOR A RESTAURANT
  findAll(query: ExtraItemRepositoryQuery): Promise<ExtraItemRepositoryResult>;

  // FIND ALL ACTIVE ITEMS FOR CUSTOMERS
  findAllActive(restaurantId: string): Promise<ExtraItemEntity[]>;

  // FIND BY CATEGORY
  findByCategory(
    restaurantId: string,
    category: ExtraItemEntity["category"],
  ): Promise<ExtraItemEntity[]>;

  // FIND MULTIPLE ITEMS BY IDS
  findByIds(
    restaurantId: string,
    extraItemIds: string[],
  ): Promise<ExtraItemEntity[]>;

  // CHECK WHETHER ITEM EXISTS
  existsById(restaurantId: string, extraItemId: string): Promise<boolean>;

  // CHECK DUPLICATE NAME
  existsByName(
    restaurantId: string,
    name: string,
    excludeId?: string,
  ): Promise<boolean>;

  // UPDATE ITEM DETAILS
  update(
    restaurantId: string,
    extraItemId: string,
    data: ExtraItemUpdateData,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // UPDATE ACTIVE STATUS
  updateStatus(
    restaurantId: string,
    extraItemId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // UPDATE STOCK
  updateStock(
    restaurantId: string,
    extraItemId: string,
    stock: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // REDUCE STOCK
  reduceStock(
    restaurantId: string,
    extraItemId: string,
    quantity: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // INCREASE STOCK
  increaseStock(
    restaurantId: string,
    extraItemId: string,
    quantity: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // BULK STOCK REDUCTION
  reduceStockBulk(
    restaurantId: string,
    items: ExtraItemStockUpdate[],
    updatedBy: string,
  ): Promise<boolean>;

  // SOFT DELETE
  softDelete(
    restaurantId: string,
    extraItemId: string,
    deletedBy: string,
  ): Promise<ExtraItemEntity | null>;

  // RESTORE
  restore(
    restaurantId: string,
    extraItemId: string,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null>;
}

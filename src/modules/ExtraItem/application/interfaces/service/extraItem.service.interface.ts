import type { CreateExtraItemDTO } from "../../dtos/request/extra-item-create.dto.js";
import type {
  RestaurantExtraItemParamsDTO,
  ExtraItemParamsDTO,
  ExtraItemStatusDTO,
} from "../../dtos/request/extra-item-params.dto.js";
import type { ExtraItemQueryDTO } from "../../dtos/request/extra-item-query.dto.js";
import type { UpdateExtraItemDTO } from "../../dtos/request/extra-item-update.dto.js";
import type {
  ExtraItemAdminResponseDTO,
  ExtraItemResponseDTO,
  ExtraItemListResponseDTO,
} from "../../dtos/response/extra-item.resposne.dto.js";

export interface IExtraItemService {
  // ==========================================
  // CREATE
  // ==========================================

  createExtraItem(
    params: RestaurantExtraItemParamsDTO,
    createdBy: string,
    data: CreateExtraItemDTO,
  ): Promise<ExtraItemAdminResponseDTO>;

  // ==========================================
  // CUSTOMER OPERATIONS
  // ==========================================

  getExtraItemById(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): Promise<ExtraItemResponseDTO>;

  getAllActiveExtraItems(
    params: RestaurantExtraItemParamsDTO,
  ): Promise<ExtraItemResponseDTO[]>;

  getExtraItemsByCategory(
    params: RestaurantExtraItemParamsDTO,
    category: ExtraItemResponseDTO["category"],
  ): Promise<ExtraItemResponseDTO[]>;

  getExtraItemsByIds(
    params: RestaurantExtraItemParamsDTO,
    extraItemIds: string[],
  ): Promise<ExtraItemResponseDTO[]>;

  // ==========================================
  // ADMIN OPERATIONS
  // ==========================================

  getAllExtraItems(
    params: RestaurantExtraItemParamsDTO,
    query: ExtraItemQueryDTO,
  ): Promise<ExtraItemListResponseDTO>;

  getExtraItemByIdForAdmin(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): Promise<ExtraItemAdminResponseDTO>;

  updateExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    data: UpdateExtraItemDTO,
  ): Promise<ExtraItemAdminResponseDTO>;

  updateExtraItemStatus(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    data: ExtraItemStatusDTO,
  ): Promise<ExtraItemAdminResponseDTO>;

  // ==========================================
  // STOCK OPERATIONS
  // ==========================================

  updateExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    stock: number,
  ): Promise<ExtraItemAdminResponseDTO>;

  reduceExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    quantity: number,
  ): Promise<ExtraItemAdminResponseDTO>;

  increaseExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    quantity: number,
  ): Promise<ExtraItemAdminResponseDTO>;

  reduceExtraItemStockBulk(
    params: RestaurantExtraItemParamsDTO,
    updatedBy: string,
    items: {
      extraItemId: string;
      quantity: number;
    }[],
  ): Promise<boolean>;

  // ==========================================
  // SOFT DELETE / RESTORE
  // ==========================================

  deleteExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    deletedBy: string,
  ): Promise<ExtraItemAdminResponseDTO>;

  restoreExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
  ): Promise<ExtraItemAdminResponseDTO>;
}

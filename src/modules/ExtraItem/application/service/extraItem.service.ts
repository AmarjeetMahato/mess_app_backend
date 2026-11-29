import { inject, injectable } from "tsyringe";
import type { IExtraItemService } from "../interfaces/service/extraItem.service.interface.js";
import type { CreateExtraItemDTO } from "../dtos/request/extra-item-create.dto.js";
import type {
  RestaurantExtraItemParamsDTO,
  ExtraItemParamsDTO,
  ExtraItemStatusDTO,
} from "../dtos/request/extra-item-params.dto.js";
import type { ExtraItemQueryDTO } from "../dtos/request/extra-item-query.dto.js";
import type { UpdateExtraItemDTO } from "../dtos/request/extra-item-update.dto.js";
import type {
  ExtraItemAdminResponseDTO,
  ExtraItemResponseDTO,
  ExtraItemListResponseDTO,
} from "../dtos/response/extra-item.resposne.dto.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IExtraItemRepository } from "../interfaces/repository/extraItem.repository.interface.js";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "../../../../shared/exceptions/index.js";
import { ExtraItemEntity } from "../../domain/entity/extraItem.entity.js";
import { Types } from "mongoose";
import type { ExtraItemStockUpdate } from "../../domain/types/extra-item.types.js";
import { ExtraItemRequestMapper } from "../../infrastructure/mappers/extra-item-request.mapper.js";
import { ExtraItemResponseMapper } from "../../infrastructure/mappers/extra-item-response.mapper.js";

@injectable()
export class ExtraItemService implements IExtraItemService {
  constructor(
    @inject(TOKENS.EXTRAITEM_REPOSITORY)
    private readonly extraItemRepository: IExtraItemRepository,
  ) {}

  // ==========================================
  // CREATE EXTRA ITEM
  // ==========================================

  async createExtraItem(
    params: RestaurantExtraItemParamsDTO,
    createdBy: string,
    data: CreateExtraItemDTO,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");
    this.ensureValidObjectId(createdBy, "User ID");

    const exists = await this.extraItemRepository.existsByName(
      params.restaurantId,
      data.name.trim(),
    );

    if (exists) {
      throw new ConflictException(
        "An extra item with this name already exists in this restaurant",
      );
    }

    const entityProps = ExtraItemRequestMapper.toCreateEntityProps(
      params.restaurantId,
      createdBy,
      data,
    );

    const entity = new ExtraItemEntity(entityProps);

    const createdItem = await this.extraItemRepository.create(entity);

    return ExtraItemResponseMapper.toAdminResponse(createdItem);
  }

  // ==========================================
  // CUSTOMER OPERATIONS
  // ==========================================

  async getExtraItemById(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): Promise<ExtraItemResponseDTO> {
    this.validateItemParams(params);

    const item = await this.getExistingExtraItem(params);

    this.ensureCustomerAvailable(item);

    return ExtraItemResponseMapper.toCustomerResponse(item);
  }

  async getAllActiveExtraItems(
    params: RestaurantExtraItemParamsDTO,
  ): Promise<ExtraItemResponseDTO[]> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");

    const items = await this.extraItemRepository.findAllActive(
      params.restaurantId,
    );

    return ExtraItemResponseMapper.toCustomerResponseList(items);
  }

  async getExtraItemsByCategory(
    params: RestaurantExtraItemParamsDTO,
    category: ExtraItemResponseDTO["category"],
  ): Promise<ExtraItemResponseDTO[]> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");

    if (!category || !category.trim()) {
      throw new BadRequestException("Extra item category is required");
    }

    const items = await this.extraItemRepository.findByCategory(
      params.restaurantId,
      category as ExtraItemEntity["category"],
    );

    return ExtraItemResponseMapper.toCustomerResponseList(items);
  }

  async getExtraItemsByIds(
    params: RestaurantExtraItemParamsDTO,
    extraItemIds: string[],
  ): Promise<ExtraItemResponseDTO[]> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");

    if (!Array.isArray(extraItemIds) || extraItemIds.length === 0) {
      throw new BadRequestException("At least one extra item ID is required");
    }

    for (const id of extraItemIds) {
      this.ensureValidObjectId(id, "Extra item ID");
    }

    const uniqueIds = [...new Set(extraItemIds)];

    const items = await this.extraItemRepository.findByIds(
      params.restaurantId,
      uniqueIds,
    );

    if (items.length !== uniqueIds.length) {
      throw new NotFoundException(
        "One or more extra items were not found or are unavailable",
      );
    }

    return ExtraItemResponseMapper.toCustomerResponseList(items);
  }

  // ==========================================
  // ADMIN OPERATIONS
  // ==========================================

  async getAllExtraItems(
    params: RestaurantExtraItemParamsDTO,
    query: ExtraItemQueryDTO,
  ): Promise<ExtraItemListResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");

    const result = await this.extraItemRepository.findAll({
      ...query,
      restaurantId: params.restaurantId,
    });

    return ExtraItemResponseMapper.toAdminListResponse(
      result.items,
      result.totalItems,
      query.page,
      query.limit,
    );
  }

  async getExtraItemByIdForAdmin(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);

    const item = await this.getExistingExtraItem(params);

    return ExtraItemResponseMapper.toAdminResponse(item);
  }

  async updateExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    data: UpdateExtraItemDTO,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");

    const existingItem = await this.getExistingExtraItem(params);

    if (data.name !== undefined) {
      const nameExists = await this.extraItemRepository.existsByName(
        params.restaurantId,
        data.name.trim(),
        params.extraItemId,
      );

      if (nameExists) {
        throw new ConflictException(
          "Another extra item with this name already exists",
        );
      }
    }

    const updateData = ExtraItemRequestMapper.toUpdateData(data);

    // Validate the update against domain rules.
    existingItem.updateDetails(updateData, updatedBy);

    const updatedItem = await this.extraItemRepository.update(
      params.restaurantId,
      params.extraItemId,
      updateData,
      updatedBy,
    );

    if (!updatedItem) {
      throw new NotFoundException(
        "Extra item not found or could not be updated",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(updatedItem);
  }

  async updateExtraItemStatus(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    data: ExtraItemStatusDTO,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");

    const existingItem = await this.getExistingExtraItem(params);

    if (existingItem.isActive === data.isActive) {
      throw new ConflictException(
        `Extra item is already ${data.isActive ? "active" : "inactive"}`,
      );
    }

    const updatedItem = await this.extraItemRepository.updateStatus(
      params.restaurantId,
      params.extraItemId,
      data.isActive,
      updatedBy,
    );

    if (!updatedItem) {
      throw new NotFoundException(
        "Extra item not found or could not be updated",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(updatedItem);
  }

  // ==========================================
  // STOCK OPERATIONS
  // ==========================================

  async updateExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    stock: number,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");
    this.ensureValidStock(stock);

    await this.getExistingExtraItem(params);

    const updatedItem = await this.extraItemRepository.updateStock(
      params.restaurantId,
      params.extraItemId,
      stock,
      updatedBy,
    );

    if (!updatedItem) {
      throw new NotFoundException(
        "Extra item not found or could not be updated",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(updatedItem);
  }

  async reduceExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    quantity: number,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");
    this.ensureValidQuantity(quantity);

    const existingItem = await this.getExistingExtraItem(params);

    if (!existingItem.hasStock(quantity)) {
      throw new ConflictException("Insufficient extra item stock");
    }

    const updatedItem = await this.extraItemRepository.reduceStock(
      params.restaurantId,
      params.extraItemId,
      quantity,
      updatedBy,
    );

    if (!updatedItem) {
      throw new ConflictException(
        "Stock could not be reduced. It may have changed during the operation",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(updatedItem);
  }

  async increaseExtraItemStock(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
    quantity: number,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");
    this.ensureValidQuantity(quantity);

    await this.getExistingExtraItem(params);

    const updatedItem = await this.extraItemRepository.increaseStock(
      params.restaurantId,
      params.extraItemId,
      quantity,
      updatedBy,
    );

    if (!updatedItem) {
      throw new NotFoundException(
        "Extra item not found or could not be updated",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(updatedItem);
  }

  async reduceExtraItemStockBulk(
    params: RestaurantExtraItemParamsDTO,
    updatedBy: string,
    items: ExtraItemStockUpdate[],
  ): Promise<boolean> {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");
    this.ensureValidObjectId(updatedBy, "User ID");

    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestException(
        "At least one extra item is required for bulk stock reduction",
      );
    }

    for (const item of items) {
      this.ensureValidObjectId(item.extraItemId, "Extra item ID");
      this.ensureValidQuantity(item.quantity);
    }

    const result = await this.extraItemRepository.reduceStockBulk(
      params.restaurantId,
      items,
      updatedBy,
    );

    if (!result) {
      throw new ConflictException(
        "Bulk stock reduction failed. One or more items may have insufficient stock or be unavailable",
      );
    }

    return true;
  }

  // ==========================================
  // SOFT DELETE / RESTORE
  // ==========================================

  async deleteExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    deletedBy: string,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(deletedBy, "User ID");

    await this.getExistingExtraItem(params);

    const deletedItem = await this.extraItemRepository.softDelete(
      params.restaurantId,
      params.extraItemId,
      deletedBy,
    );

    if (!deletedItem) {
      throw new NotFoundException("Extra item not found or already deleted");
    }

    return ExtraItemResponseMapper.toAdminResponse(deletedItem);
  }

  async restoreExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
    updatedBy: string,
  ): Promise<ExtraItemAdminResponseDTO> {
    this.validateItemParams(params);
    this.ensureValidObjectId(updatedBy, "User ID");

    const restoredItem = await this.extraItemRepository.restore(
      params.restaurantId,
      params.extraItemId,
      updatedBy,
    );

    if (!restoredItem) {
      throw new NotFoundException(
        "Deleted extra item not found or already restored",
      );
    }

    return ExtraItemResponseMapper.toAdminResponse(restoredItem);
  }

  // ==========================================
  // PRIVATE VALIDATION / HELPERS
  // ==========================================

  private ensureValidObjectId(value: string, fieldName: string): void {
    if (!Types.ObjectId.isValid(value)) {
      throw new BadRequestException(`Invalid ${fieldName}`);
    }
  }

  private validateItemParams(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): void {
    this.ensureValidObjectId(params.restaurantId, "Restaurant ID");
    this.ensureValidObjectId(params.extraItemId, "Extra item ID");
  }

  private ensureValidQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new BadRequestException("Quantity must be a positive integer");
    }
  }

  private ensureValidStock(stock: number): void {
    if (!Number.isInteger(stock) || stock < -1) {
      throw new BadRequestException(
        "Stock must be an integer greater than or equal to -1",
      );
    }
  }

  private async getExistingExtraItem(
    params: RestaurantExtraItemParamsDTO & ExtraItemParamsDTO,
  ): Promise<ExtraItemEntity> {
    const item = await this.extraItemRepository.findById(
      params.restaurantId,
      params.extraItemId,
    );

    if (!item) {
      throw new NotFoundException("Extra item not found");
    }

    return item;
  }

  private ensureCustomerAvailable(item: ExtraItemEntity): void {
    if (item.isDeleted || !item.isActive) {
      throw new NotFoundException("Extra item is not available");
    }

    if (!item.hasStock()) {
      throw new ConflictException("Extra item is currently out of stock");
    }
  }
}

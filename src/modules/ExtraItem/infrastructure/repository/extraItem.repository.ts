import { inject, injectable } from "tsyringe";
import type { IExtraItem } from "../models/extraItem.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import type { IExtraItemRepository } from "../../application/interfaces/repository/extraItem.repository.interface.js";
import type { ExtraItemEntity } from "../../domain/entity/extraItem.entity.js";
import type {
  ExtraItemRepositoryQuery,
  ExtraItemRepositoryResult,
  ExtraItemStockUpdate,
} from "../../domain/types/extra-item.types.js";
import type { ExtraItemUpdateData } from "../mappers/extra-item-request.mapper.js";
import { Types } from "mongoose";
import { ExtraItemMapper } from "../mappers/extra-item.mapper.js";

@injectable()
export class ExtraItemRepository implements IExtraItemRepository {
  constructor(
    @inject(TOKENS.EXTRAITEM_MODEL)
    private readonly extraItemModel: MongoModel<IExtraItem>,
  ) {}

  // -----------------------------------------
  // CREATE
  // -----------------------------------------

  async create(extraItem: ExtraItemEntity): Promise<ExtraItemEntity> {
    const persistenceData = ExtraItemMapper.toPersistence(extraItem);

    const created = await this.extraItemModel.create(persistenceData);

    return ExtraItemMapper.toEntity(created);
  }

  // -----------------------------------------
  // FIND BY ID
  // -----------------------------------------

  async findById(
    restaurantId: string,
    extraItemId: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");

    const item = await this.extraItemModel
      .findOne({
        _id: new Types.ObjectId(extraItemId),
        restaurantId: new Types.ObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return item ? ExtraItemMapper.toEntity(item) : null;
  }

  // -----------------------------------------
  // FIND ALL (ADMIN)
  // -----------------------------------------

  async findAll(
    query: ExtraItemRepositoryQuery,
  ): Promise<ExtraItemRepositoryResult> {
    this.ensureValidObjectId(query.restaurantId, "Restaurant ID");

    const page = Math.max(1, query.page);
    const limit = Math.min(100, Math.max(1, query.limit));
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {
      restaurantId: new Types.ObjectId(query.restaurantId),
      isDeleted: query.isDeleted ?? false,
    };

    if (query.search?.trim()) {
      const escapedSearch = this.escapeRegex(query.search.trim());

      filter["name"] = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    if (query.category !== undefined) {
      filter["category"] = query.category;
    }

    if (query.isActive !== undefined) {
      filter["isActive"] = query.isActive;
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      const priceFilter: Record<string, number> = {};

      if (query.minPrice !== undefined) {
        priceFilter["$gte"] = query.minPrice;
      }

      if (query.maxPrice !== undefined) {
        priceFilter["$lte"] = query.maxPrice;
      }

      filter["price"] = priceFilter;
    }

    const allowedSortFields = [
      "name",
      "price",
      "category",
      "createdAt",
      "updatedAt",
    ] as const;

    const sortBy = allowedSortFields.includes(
      query.sortBy as (typeof allowedSortFields)[number],
    )
      ? query.sortBy!
      : "createdAt";

    const sortOrder = query.sortOrder === "asc" ? 1 : -1;

    const [items, totalItems] = await Promise.all([
      this.extraItemModel
        .find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .exec(),

      this.extraItemModel.countDocuments(filter).exec(),
    ]);

    return {
      items: items.map((item) => ExtraItemMapper.toEntity(item)),
      totalItems,
    };
  }

  // -----------------------------------------
  // FIND ALL ACTIVE (CUSTOMER)
  // -----------------------------------------

  async findAllActive(restaurantId: string): Promise<ExtraItemEntity[]> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");

    const items = await this.extraItemModel
      .find({
        restaurantId: new Types.ObjectId(restaurantId),
        isActive: true,
        isDeleted: false,
        $or: [{ stock: -1 }, { stock: { $gt: 0 } }],
      })
      .sort({ category: 1, name: 1 })
      .exec();

    return items.map((item) => ExtraItemMapper.toEntity(item));
  }

  // -----------------------------------------
  // FIND BY CATEGORY
  // -----------------------------------------

  async findByCategory(
    restaurantId: string,
    category: ExtraItemEntity["category"],
  ): Promise<ExtraItemEntity[]> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");

    const items = await this.extraItemModel
      .find({
        restaurantId: new Types.ObjectId(restaurantId),
        category,
        isActive: true,
        isDeleted: false,
        $or: [{ stock: -1 }, { stock: { $gt: 0 } }],
      })
      .sort({ name: 1 })
      .exec();

    return items.map((item) => ExtraItemMapper.toEntity(item));
  }

  // -----------------------------------------
  // FIND MULTIPLE ITEMS BY IDS
  // -----------------------------------------

  async findByIds(
    restaurantId: string,
    extraItemIds: string[],
  ): Promise<ExtraItemEntity[]> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");

    if (extraItemIds.length === 0) {
      return [];
    }

    const uniqueIds = [...new Set(extraItemIds)];

    uniqueIds.forEach((id) => this.ensureValidObjectId(id, "Extra item ID"));

    const items = await this.extraItemModel
      .find({
        _id: {
          $in: uniqueIds.map((id) => new Types.ObjectId(id)),
        },
        restaurantId: new Types.ObjectId(restaurantId),
        isActive: true,
        isDeleted: false,
      })
      .exec();

    return items.map((item) => ExtraItemMapper.toEntity(item));
  }

  // -----------------------------------------
  // EXISTS BY ID
  // -----------------------------------------

  async existsById(
    restaurantId: string,
    extraItemId: string,
  ): Promise<boolean> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");

    const exists = await this.extraItemModel.exists({
      _id: new Types.ObjectId(extraItemId),
      restaurantId: new Types.ObjectId(restaurantId),
      isDeleted: false,
    });

    return exists !== null;
  }

  // -----------------------------------------
  // EXISTS BY NAME
  // -----------------------------------------

  async existsByName(
    restaurantId: string,
    name: string,
    excludeId?: string,
  ): Promise<boolean> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");

    const filter: Record<string, unknown> = {
      restaurantId: new Types.ObjectId(restaurantId),
      name: {
        $regex: `^${this.escapeRegex(name.trim())}$`,
        $options: "i",
      },
      isDeleted: false,
    };

    if (excludeId !== undefined) {
      this.ensureValidObjectId(excludeId, "Extra item ID");
      filter["id"] = { $ne: new Types.ObjectId(excludeId) };
    }

    const exists = await this.extraItemModel.exists(filter);

    return exists !== null;
  }

  // -----------------------------------------
  // UPDATE DETAILS
  // -----------------------------------------

  async update(
    restaurantId: string,
    extraItemId: string,
    data: ExtraItemUpdateData,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");

    const updateData = {
      ...data,
      updatedBy: new Types.ObjectId(updatedBy),
    };

    const updated = await this.extraItemModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(extraItemId),
          restaurantId: new Types.ObjectId(restaurantId),
          isDeleted: false,
        },
        { $set: updateData },
        { new: true, runValidators: true },
      )
      .exec();

    return updated ? ExtraItemMapper.toEntity(updated) : null;
  }

  // -----------------------------------------
  // UPDATE STATUS
  // -----------------------------------------

  async updateStatus(
    restaurantId: string,
    extraItemId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");

    const updated = await this.extraItemModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(extraItemId),
          restaurantId: new Types.ObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            isActive,
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return updated ? ExtraItemMapper.toEntity(updated) : null;
  }

  // -----------------------------------------
  // UPDATE STOCK
  // -----------------------------------------

  async updateStock(
    restaurantId: string,
    extraItemId: string,
    stock: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");

    if (!Number.isInteger(stock) || stock < -1) {
      throw new Error("Stock must be -1 or a non-negative integer");
    }

    const updated = await this.extraItemModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(extraItemId),
          restaurantId: new Types.ObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            stock,
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return updated ? ExtraItemMapper.toEntity(updated) : null;
  }

  // -----------------------------------------
  // REDUCE STOCK (ATOMIC)
  // -----------------------------------------

  async reduceStock(
    restaurantId: string,
    extraItemId: string,
    quantity: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");
    this.ensureValidQuantity(quantity);

    const baseFilter = {
      _id: new Types.ObjectId(extraItemId),
      restaurantId: new Types.ObjectId(restaurantId),
      isActive: true,
      isDeleted: false,
    };

    const audit = {
      updatedBy: new Types.ObjectId(updatedBy),
    };

    // First try to decrement finite stock atomically.
    const finiteStockUpdate = await this.extraItemModel
      .findOneAndUpdate(
        {
          ...baseFilter,
          stock: { $gte: quantity, $ne: -1 },
        },
        {
          $inc: { stock: -quantity },
          $set: audit,
        },
        { new: true, runValidators: true },
      )
      .exec();

    if (finiteStockUpdate) {
      return ExtraItemMapper.toEntity(finiteStockUpdate);
    }

    // Unlimited stock: update audit fields without changing stock.
    const unlimitedStockUpdate = await this.extraItemModel
      .findOneAndUpdate(
        {
          ...baseFilter,
          stock: -1,
        },
        { $set: audit },
        { new: true, runValidators: true },
      )
      .exec();

    return unlimitedStockUpdate
      ? ExtraItemMapper.toEntity(unlimitedStockUpdate)
      : null;
  }

  // -----------------------------------------
  // INCREASE STOCK (ATOMIC)
  // -----------------------------------------

  async increaseStock(
    restaurantId: string,
    extraItemId: string,
    quantity: number,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");
    this.ensureValidQuantity(quantity);

    const baseFilter = {
      _id: new Types.ObjectId(extraItemId),
      restaurantId: new Types.ObjectId(restaurantId),
      isDeleted: false,
    };

    // Increase finite stock.
    const finiteStockUpdate = await this.extraItemModel
      .findOneAndUpdate(
        {
          ...baseFilter,
          stock: { $gte: 0 },
        },
        {
          $inc: { stock: quantity },
          $set: {
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    if (finiteStockUpdate) {
      return ExtraItemMapper.toEntity(finiteStockUpdate);
    }

    // Unlimited stock remains unlimited.
    const unlimitedStockUpdate = await this.extraItemModel
      .findOneAndUpdate(
        {
          ...baseFilter,
          stock: -1,
        },
        {
          $set: {
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return unlimitedStockUpdate
      ? ExtraItemMapper.toEntity(unlimitedStockUpdate)
      : null;
  }

  // -----------------------------------------
  // BULK REDUCE STOCK (TRANSACTION)
  // -----------------------------------------

  async reduceStockBulk(
    restaurantId: string,
    items: ExtraItemStockUpdate[],
    updatedBy: string,
  ): Promise<boolean> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");

    if (items.length === 0) {
      return true;
    }

    // Merge duplicate item IDs so each item is updated once.
    const quantityMap = new Map<string, number>();

    for (const item of items) {
      this.ensureValidObjectId(item.extraItemId, "Extra item ID");
      this.ensureValidQuantity(item.quantity);

      const current = quantityMap.get(item.extraItemId) ?? 0;
      quantityMap.set(item.extraItemId, current + item.quantity);
    }

    const session = await this.extraItemModel.db.startSession();

    try {
      await session.withTransaction(async () => {
        for (const [extraItemId, quantity] of quantityMap) {
          const baseFilter = {
            _id: new Types.ObjectId(extraItemId),
            restaurantId: new Types.ObjectId(restaurantId),
            isActive: true,
            isDeleted: false,
          };

          const audit = {
            updatedBy: new Types.ObjectId(updatedBy),
          };

          // Try finite stock first.
          const finiteUpdate = await this.extraItemModel
            .findOneAndUpdate(
              {
                ...baseFilter,
                stock: { $gte: quantity, $ne: -1 },
              },
              {
                $inc: { stock: -quantity },
                $set: audit,
              },
              {
                new: true,
                runValidators: true,
                session,
              },
            )
            .exec();

          if (finiteUpdate) {
            continue;
          }

          // Unlimited stock does not need decrementing.
          const unlimitedUpdate = await this.extraItemModel
            .findOneAndUpdate(
              {
                ...baseFilter,
                stock: -1,
              },
              { $set: audit },
              {
                new: true,
                runValidators: true,
                session,
              },
            )
            .exec();

          if (!unlimitedUpdate) {
            throw new Error(
              `Insufficient stock or extra item not available: ${extraItemId}`,
            );
          }
        }
      });

      return true;
    } catch (error) {
      // A failed transaction rolls back all stock updates.
      if (
        error instanceof Error &&
        error.message.startsWith("Insufficient stock or extra item")
      ) {
        return false;
      }

      throw error;
    } finally {
      await session.endSession();
    }
  }

  // -----------------------------------------
  // SOFT DELETE
  // -----------------------------------------

  async softDelete(
    restaurantId: string,
    extraItemId: string,
    deletedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(deletedBy, "Deleted by user ID");

    const now = new Date();

    const deleted = await this.extraItemModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(extraItemId),
          restaurantId: new Types.ObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            isDeleted: true,
            isActive: false,
            deletedBy: new Types.ObjectId(deletedBy),
            deletedAt: now,
            updatedBy: new Types.ObjectId(deletedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return deleted ? ExtraItemMapper.toEntity(deleted) : null;
  }

  // -----------------------------------------
  // RESTORE
  // -----------------------------------------

  async restore(
    restaurantId: string,
    extraItemId: string,
    updatedBy: string,
  ): Promise<ExtraItemEntity | null> {
    this.ensureValidObjectId(restaurantId, "Restaurant ID");
    this.ensureValidObjectId(extraItemId, "Extra item ID");
    this.ensureValidObjectId(updatedBy, "Updated by user ID");

    const restored = await this.extraItemModel
      .findOneAndUpdate(
        {
          _id: new Types.ObjectId(extraItemId),
          restaurantId: new Types.ObjectId(restaurantId),
          isDeleted: true,
        },
        {
          $set: {
            isDeleted: false,
            isActive: false,
            deletedBy: null,
            deletedAt: null,
            updatedBy: new Types.ObjectId(updatedBy),
          },
        },
        { new: true, runValidators: true },
      )
      .exec();

    return restored ? ExtraItemMapper.toEntity(restored) : null;
  }

  // -----------------------------------------
  // PRIVATE HELPERS
  // -----------------------------------------

  private ensureValidObjectId(value: string, fieldName: string): void {
    if (!Types.ObjectId.isValid(value)) {
      throw new Error(`Invalid ${fieldName}`);
    }
  }

  private ensureValidQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }
  }

  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}

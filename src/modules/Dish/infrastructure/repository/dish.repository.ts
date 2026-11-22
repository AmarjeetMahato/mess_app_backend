import { injectable, inject } from "tsyringe";
import mongoose, { Mongoose, Types, type SortOrder } from "mongoose";
import { DishMapper } from "../mappers/dish.mapper.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type {
  IDishRepository,
  CreateDishData,
  DishFilter,
  DishPaginatedResult,
  UpdateDishData,
  DishSortItem,
  DishRatingUpdate,
} from "../../application/interfaces/repository/dish.repository.interface.js";
import type { DishEntity } from "../../domain/entity/dish.entity.js";
import type { IDish } from "../persistence/dist.interface.js";

@injectable()
export class DishRepository implements IDishRepository {
  constructor(
    @inject(TOKENS.DISH_MODEL)
    private readonly dishModel: MongoModel<IDish>,
  ) {}

  // ============================================
  // PRIVATE HELPERS
  // ============================================

  private toObjectId(id: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid MongoDB ObjectId");
    }

    return new Types.ObjectId(id);
  }

  private toEntity(document: unknown): DishEntity {
    return DishMapper.toEntity(document as IDish & { _id: Types.ObjectId });
  }

  private toEntities(documents: unknown[]): DishEntity[] {
    return documents.map((document) => this.toEntity(document));
  }

  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  private activeDishFilter(
    dishId: string,
    restaurantId: string,
  ): mongoose.QueryFilter<IDish> {
    return {
      _id: this.toObjectId(dishId),
      restaurantId: this.toObjectId(restaurantId),
      isDeleted: false,
    };
  }

  // ============================================
  // CREATE
  // ============================================

  async create(data: CreateDishData): Promise<DishEntity> {
    const dish = await this.dishModel.create(data);

    return this.toEntity(dish);
  }

  // ============================================
  // FIND SINGLE DISH
  // ============================================

  async findById(
    dishId: string,
    restaurantId: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOne(this.activeDishFilter(dishId, restaurantId))
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  async findByIdForAdmin(
    dishId: string,
    restaurantId: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOne({
        _id: this.toObjectId(dishId),
        restaurantId: this.toObjectId(restaurantId),
      })
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  async findBySlug(
    slug: string,
    restaurantId: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOne({
        slug,
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  async findByName(
    name: string,
    restaurantId: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOne({
        name: {
          $regex: `^${this.escapeRegex(name.trim())}$`,
          $options: "i",
        },
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  // ============================================
  // EXISTENCE CHECKS
  // ============================================

  async existsById(dishId: string, restaurantId: string): Promise<boolean> {
    const dish = await this.dishModel
      .exists(this.activeDishFilter(dishId, restaurantId))
      .exec();

    return dish !== null;
  }

  async existsBySlug(
    slug: string,
    restaurantId: string,
    excludeDishId?: string,
  ): Promise<boolean> {
    const filter: mongoose.QueryFilter<IDish> = {
      slug,
      restaurantId: this.toObjectId(restaurantId),
      isDeleted: false,
    };

    if (excludeDishId) {
      filter._id = {
        $ne: this.toObjectId(excludeDishId),
      };
    }

    const dish = await this.dishModel.exists(filter).exec();

    return dish !== null;
  }

  async existsByCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<boolean> {
    const dish = await this.dishModel
      .exists({
        categoryId: this.toObjectId(categoryId),
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return dish !== null;
  }

  // ============================================
  // CUSTOMER MENU OPERATIONS
  // ============================================

  async findAvailableDishes(restaurantId: string): Promise<DishEntity[]> {
    const dishes = await this.dishModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isAvailable: true,
        isDeleted: false,
      })
      .sort({ sortOrder: 1, createdAt: -1 })
      .exec();

    return this.toEntities(dishes);
  }

  async findAvailableDishesByCategory(
    categoryId: string,
    restaurantId: string,
  ): Promise<DishEntity[]> {
    const dishes = await this.dishModel
      .find({
        categoryId: this.toObjectId(categoryId),
        restaurantId: this.toObjectId(restaurantId),
        isAvailable: true,
        isDeleted: false,
      })
      .sort({ sortOrder: 1, createdAt: -1 })
      .exec();

    return this.toEntities(dishes);
  }

  async findFeaturedDishes(
    restaurantId: string,
    limit: number,
  ): Promise<DishEntity[]> {
    const dishes = await this.dishModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isAvailable: true,
        isRecommended: true,
        isDeleted: false,
      })
      .sort({ sortOrder: 1, ratingAvg: -1 })
      .limit(Math.max(1, Math.min(limit, 100)))
      .exec();

    return this.toEntities(dishes);
  }

  async findPopularDishes(
    restaurantId: string,
    limit: number,
  ): Promise<DishEntity[]> {
    const dishes = await this.dishModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isAvailable: true,
        isDeleted: false,
      })
      .sort({
        totalOrdered: -1,
        ratingAvg: -1,
        ratingCount: -1,
      })
      .limit(Math.max(1, Math.min(limit, 100)))
      .exec();

    return this.toEntities(dishes);
  }

  // ============================================
  // ADMIN DISH OPERATIONS
  // ============================================

  async findAllForAdmin(filter: DishFilter): Promise<DishPaginatedResult> {
    const {
      restaurantId,
      categoryId,
      search,
      vegType,
      isAvailable,
      isRecommended,
      minPrice,
      maxPrice,
      includeDeleted = false,
      sortBy = "sortOrder",
      sortOrder = "asc",
      page,
      limit,
    } = filter;

    const query: mongoose.QueryFilter<IDish> = {
      restaurantId: this.toObjectId(restaurantId),
    };

    if (!includeDeleted) {
      query.isDeleted = false;
    }

    if (categoryId) {
      query.categoryId = this.toObjectId(categoryId);
    }

    if (vegType) {
      query.vegType = vegType;
    }

    if (isAvailable !== undefined) {
      query.isAvailable = isAvailable;
    }

    if (isRecommended !== undefined) {
      query.isRecommended = isRecommended;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};

      if (minPrice !== undefined) {
        query.price.$gte = minPrice;
      }

      if (maxPrice !== undefined) {
        query.price.$lte = maxPrice;
      }
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(this.escapeRegex(search.trim()), "i");

      query.$or = [{ name: searchRegex }, { description: searchRegex }];
    }

    const skip = (page - 1) * limit;

    const sortDirection = sortOrder === "asc" ? 1 : -1;

    const sort: Record<string, SortOrder> = {
      [sortBy]: sortOrder === "asc" ? 1 : -1,
      _id: 1,
    };

    const [documents, total] = await Promise.all([
      this.dishModel.find(query).sort(sort).skip(skip).limit(limit).exec(),

      this.dishModel.countDocuments(query).exec(),
    ]);

    return {
      items: this.toEntities(documents),

      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findAllByCategoryForAdmin(
    categoryId: string,
    restaurantId: string,
    page: number,
    limit: number,
  ): Promise<DishPaginatedResult> {
    return this.findAllForAdmin({
      restaurantId,
      categoryId,
      page,
      limit,
    });
  }

  // ============================================
  // UPDATE DISH
  // ============================================

  async update(
    dishId: string,
    restaurantId: string,
    data: UpdateDishData,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOneAndUpdate(
        this.activeDishFilter(dishId, restaurantId),
        {
          $set: data,
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  // ============================================
  // AVAILABILITY
  // ============================================

  async updateAvailability(
    dishId: string,
    restaurantId: string,
    isAvailable: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOneAndUpdate(
        this.activeDishFilter(dishId, restaurantId),
        {
          $set: {
            isAvailable,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  // ============================================
  // RECOMMENDATION
  // ============================================

  async updateRecommendation(
    dishId: string,
    restaurantId: string,
    isRecommended: boolean,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOneAndUpdate(
        this.activeDishFilter(dishId, restaurantId),
        {
          $set: {
            isRecommended,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  // ============================================
  // SORT ORDER
  // ============================================

  async updateSortOrder(
    dishId: string,
    restaurantId: string,
    sortOrder: number,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOneAndUpdate(
        this.activeDishFilter(dishId, restaurantId),
        {
          $set: {
            sortOrder,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  async bulkUpdateSortOrder(
    restaurantId: string,
    items: DishSortItem[],
    updatedBy: string,
  ): Promise<boolean> {
    if (items.length === 0) {
      return true;
    }

    const uniqueIds = new Set(items.map((item) => item.dishId));

    if (uniqueIds.size !== items.length) {
      return false;
    }

    if (
      items.some(
        (item) => !Number.isInteger(item.sortOrder) || item.sortOrder < 0,
      )
    ) {
      return false;
    }

    const restaurantObjectId = this.toObjectId(restaurantId);
    const updatedByObjectId = this.toObjectId(updatedBy);

    const operations = items.map((item) => ({
      updateOne: {
        filter: {
          _id: this.toObjectId(item.dishId),
          restaurantId: restaurantObjectId,
          isDeleted: false,
        },
        update: {
          $set: {
            sortOrder: item.sortOrder,
            updatedBy: updatedByObjectId,
          },
        },
      },
    }));

    const result = await this.dishModel.bulkWrite(operations, {
      ordered: true,
    });

    return result.matchedCount === items.length;
  }

  // ============================================
  // SOFT DELETE
  // ============================================

  async softDelete(
    dishId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<boolean> {
    const result = await this.dishModel
      .updateOne(this.activeDishFilter(dishId, restaurantId), {
        $set: {
          isDeleted: true,
          isAvailable: false,
          deletedBy: this.toObjectId(deletedBy),
          deletedAt: new Date(),
        },
      })
      .exec();

    return result.modifiedCount > 0;
  }

  // ============================================
  // RESTORE
  // ============================================

  async restore(
    dishId: string,
    restaurantId: string,
    updatedBy: string,
  ): Promise<DishEntity | null> {
    const dish = await this.dishModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(dishId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: true,
        },
        {
          $set: {
            isDeleted: false,
            isAvailable: true,
            deletedBy: null,
            deletedAt: null,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return dish ? this.toEntity(dish) : null;
  }

  // ============================================
  // ORDER STATISTICS
  // ============================================

  async incrementTotalOrdered(
    dishId: string,
    restaurantId: string,
    quantity: number,
  ): Promise<boolean> {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return false;
    }

    const result = await this.dishModel
      .updateOne(this.activeDishFilter(dishId, restaurantId), {
        $inc: {
          totalOrdered: quantity,
        },
      })
      .exec();

    return result.modifiedCount > 0;
  }

  // ============================================
  // RATING STATISTICS
  // ============================================

  async updateRatingStats(
    dishId: string,
    restaurantId: string,
    rating: DishRatingUpdate,
  ): Promise<boolean> {
    if (
      !Number.isFinite(rating.ratingAvg) ||
      rating.ratingAvg < 0 ||
      rating.ratingAvg > 5 ||
      !Number.isInteger(rating.ratingCount) ||
      rating.ratingCount < 0
    ) {
      return false;
    }

    const result = await this.dishModel
      .updateOne(this.activeDishFilter(dishId, restaurantId), {
        $set: {
          ratingAvg: rating.ratingAvg,
          ratingCount: rating.ratingCount,
        },
      })
      .exec();

    return result.modifiedCount > 0;
  }

  // ============================================
  // COUNTS
  // ============================================

  async countByRestaurant(
    restaurantId: string,
    includeDeleted = false,
  ): Promise<number> {
    const filter: mongoose.QueryFilter<IDish> = {
      restaurantId: this.toObjectId(restaurantId),
    };

    if (!includeDeleted) {
      filter.isDeleted = false;
    }

    return this.dishModel.countDocuments(filter).exec();
  }

  async countAvailableByRestaurant(restaurantId: string): Promise<number> {
    return this.dishModel
      .countDocuments({
        restaurantId: this.toObjectId(restaurantId),
        isAvailable: true,
        isDeleted: false,
      })
      .exec();
  }

  async countByCategory(
    categoryId: string,
    restaurantId: string,
    includeDeleted = false,
  ): Promise<number> {
    const filter: mongoose.QueryFilter<IDish> = {
      categoryId: this.toObjectId(categoryId),
      restaurantId: this.toObjectId(restaurantId),
    };

    if (!includeDeleted) {
      filter.isDeleted = false;
    }

    return this.dishModel.countDocuments(filter).exec();
  }

  // ============================================
  // PERMANENT DELETE
  // ============================================

  async permanentlyDelete(
    dishId: string,
    restaurantId: string,
  ): Promise<boolean> {
    const result = await this.dishModel
      .deleteOne({
        _id: this.toObjectId(dishId),
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: true,
      })
      .exec();

    return result.deletedCount > 0;
  }
}

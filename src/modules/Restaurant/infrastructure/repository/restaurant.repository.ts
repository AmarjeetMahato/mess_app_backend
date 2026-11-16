import { inject, injectable } from "tsyringe";
import type { IRestaurantRepository } from "../../applications/interfaces/reppository/restaurant.repository.interface.js";
import type { RestaurantEntity } from "../../domain/entites/restauraut.entity.js";
import type {
  RestaurantCreateInput,
  RestaurantQuery,
  PaginatedRestaurants,
  RestaurantUpdateInput,
} from "../../domain/types/restaurant.repository.types.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IRestaurant } from "../persistence/restaurant.interface.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import mongoose, { Types } from "mongoose";
import { RestaurantMapper } from "../mappers/restauraut.mapper.js";

@injectable()
export class RestaurantRepository implements IRestaurantRepository {
  constructor(
    @inject(TOKENS.RESTAURANT_MODEL)
    private readonly restaurantModel: MongoModel<IRestaurant>,
  ) {}

  /**
   * Create a restaurant.
   */
  async create(data: RestaurantCreateInput): Promise<RestaurantEntity> {
    const restaurant = await this.restaurantModel.create(data);

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Find restaurant by ID.
   */
  async findById(restaurantId: string): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findById(restaurantId);

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Find restaurant by ID and owner ID.
   */
  async findByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
  ): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findOne({
      _id: restaurantId,
      ownerId: new Types.ObjectId(ownerId),
    });

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Find restaurant by unique slug.
   */
  async findBySlug(slug: string): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findOne({ slug });

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Find all restaurants belonging to an owner.
   */
  async findByOwnerId(ownerId: string): Promise<RestaurantEntity[]> {
    const restaurants = await this.restaurantModel
      .find({
        ownerId: new Types.ObjectId(ownerId),
      })
      .sort({ createdAt: -1 });

    return restaurants.map(RestaurantMapper.toDomain);
  }

  /**
   * Find restaurants with filtering and pagination.
   */
  async findAll(query: RestaurantQuery): Promise<PaginatedRestaurants> {
    const { page, limit, search, ownerId, zoneCode, isOpen, isActive } = query;

    const filter: mongoose.QueryFilter<IRestaurant> = {};

    if (ownerId) {
      filter.ownerId = new Types.ObjectId(ownerId);
    }

    if (zoneCode) {
      filter.zoneCodes = zoneCode;
    }

    if (typeof isOpen === "boolean") {
      filter.isOpen = isOpen;
    }

    if (typeof isActive === "boolean") {
      filter.isActive = isActive;
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );

      filter.$or = [
        { name: searchRegex },
        { slug: searchRegex },
        { description: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;

    const [restaurants, total] = await Promise.all([
      this.restaurantModel
        .find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),

      this.restaurantModel.countDocuments(filter),
    ]);

    return {
      items: restaurants.map(RestaurantMapper.toDomain),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Update restaurant by ID.
   */
  async updateById(
    restaurantId: string,
    data: RestaurantUpdateInput,
  ): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findByIdAndUpdate(
      restaurantId,
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Update restaurant by ID and owner ID.
   */
  async updateByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
    data: RestaurantUpdateInput,
  ): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findOneAndUpdate(
      {
        _id: restaurantId,
        ownerId: new Types.ObjectId(ownerId),
      },
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Update restaurant open/closed status.
   */
  async updateOpenStatus(
    restaurantId: string,
    isOpen: boolean,
  ): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findByIdAndUpdate(
      restaurantId,
      {
        $set: { isOpen },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }

  /**
   * Update restaurant active/inactive status.
   */
  async updateActiveStatus(
    restaurantId: string,
    isActive: boolean,
  ): Promise<RestaurantEntity | null> {
    const restaurant = await this.restaurantModel.findByIdAndUpdate(
      restaurantId,
      {
        $set: { isActive },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!restaurant) {
      return null;
    }

    return RestaurantMapper.toDomain(restaurant);
  }
}

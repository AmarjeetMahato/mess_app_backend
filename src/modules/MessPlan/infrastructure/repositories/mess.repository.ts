import { inject, injectable } from "tsyringe";
import mongoose, { Types } from "mongoose";
import type { IMessPlanRepository } from "../../application/interfaces/repository/mess.repository.interface.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { CreateMessPlanDTO } from "../../application/dto/request/mess-plan-create.dto.js";
import type { UpdateMessPlanDTO } from "../../application/dto/request/mess-plan-update.dto.js";
import type { MessPlanEntity } from "../../domain/entities/mess.entity.js";
import type {
  MessPlanFilter,
  MessPlanPaginationOptions,
  MessPlanPaginationResult,
} from "../../domain/types/messPlan.repsository.types.js";
import { MessPlanMapper } from "../mappers/mess.mapper.js";
import type { IMessPlan } from "../models/mess.interface.js";

@injectable()
export class MessPlanRepository implements IMessPlanRepository {
  constructor(
    @inject(TOKENS.MESSPLAN_MODEL)
    private readonly messPlanModel: MongoModel<IMessPlan>,
  ) {}

  // ==================================================
  // PRIVATE HELPERS
  // ==================================================

  private toObjectId(id: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error(`Invalid MongoDB ObjectId: ${id}`);
    }

    return new Types.ObjectId(id);
  }

  private toEntity(
    document: InstanceType<MongoModel<IMessPlan>>,
  ): MessPlanEntity {
    return MessPlanMapper.toEntity(document);
  }

  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  private buildFilter(filter: MessPlanFilter): mongoose.QueryFilter<IMessPlan> {
    const query: mongoose.QueryFilter<IMessPlan> = {
      restaurantId: this.toObjectId(filter.restaurantId),
      isDeleted: filter.isDeleted ?? false,
    };

    if (filter.name) {
      query.name = filter.name;
    }

    if (filter.isActive !== undefined) {
      query.isActive = filter.isActive;
    }

    if (filter.isPopular !== undefined) {
      query.isPopular = filter.isPopular;
    }

    if (filter.search?.trim()) {
      const searchRegex = new RegExp(
        this.escapeRegex(filter.search.trim()),
        "i",
      );

      query.$or = [
        { name: searchRegex },
        { slug: searchRegex },
        { description: searchRegex },
        { features: searchRegex },
      ];
    }

    return query;
  }

  private buildSort(
    pagination: MessPlanPaginationOptions,
  ): Record<string, 1 | -1> {
    const sortBy = pagination.sortBy ?? "createdAt";
    const sortOrder = pagination.sortOrder ?? "desc";

    return {
      [sortBy]: sortOrder === "asc" ? 1 : -1,
    };
  }

  // ==================================================
  // CREATE
  // ==================================================

  async create(
    restaurantId: string,
    createdBy: string,
    data: CreateMessPlanDTO,
  ): Promise<MessPlanEntity> {
    const document = await this.messPlanModel.create({
      ...data,
      restaurantId: this.toObjectId(restaurantId),
      createdBy: this.toObjectId(createdBy),

      updatedBy: null,
      deletedBy: null,
      deletedAt: null,
      isDeleted: false,
    });

    return this.toEntity(document);
  }

  // ==================================================
  // READ
  // ==================================================

  async findById(
    messPlanId: string,
    restaurantId: string,
  ): Promise<MessPlanEntity | null> {
    const document = await this.messPlanModel
      .findOne({
        _id: this.toObjectId(messPlanId),
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return document ? this.toEntity(document) : null;
  }

  async findBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<MessPlanEntity | null> {
    const document = await this.messPlanModel
      .findOne({
        restaurantId: this.toObjectId(restaurantId),
        slug,
        isDeleted: false,
      })
      .exec();

    return document ? this.toEntity(document) : null;
  }

  async findAllByRestaurant(restaurantId: string): Promise<MessPlanEntity[]> {
    const documents = await this.messPlanModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .sort({ createdAt: -1 })
      .exec();

    return documents.map((document) => this.toEntity(document));
  }

  async findActiveByRestaurant(
    restaurantId: string,
  ): Promise<MessPlanEntity[]> {
    const documents = await this.messPlanModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isActive: true,
        isDeleted: false,
      })
      .sort({ isPopular: -1, createdAt: -1 })
      .exec();

    return documents.map((document) => this.toEntity(document));
  }

  // ==================================================
  // PAGINATION
  // ==================================================

  async findAllPaginated(
    filter: MessPlanFilter,
    pagination: MessPlanPaginationOptions,
  ): Promise<MessPlanPaginationResult> {
    const page = Math.max(1, pagination.page);
    const limit = Math.min(100, Math.max(1, pagination.limit));

    const skip = (page - 1) * limit;

    const query = this.buildFilter(filter);
    const sort = this.buildSort(pagination);

    const [documents, totalItems] = await Promise.all([
      this.messPlanModel.find(query).sort(sort).skip(skip).limit(limit).exec(),

      this.messPlanModel.countDocuments(query).exec(),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      data: documents.map((document) => this.toEntity(document)),
      totalItems,
      currentPage: page,
      totalPages,
      limit,
    };
  }

  // ==================================================
  // UPDATE
  // ==================================================

  async update(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    data: UpdateMessPlanDTO,
  ): Promise<MessPlanEntity | null> {
    const document = await this.messPlanModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(messPlanId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            ...data,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? this.toEntity(document) : null;
  }

  // ==================================================
  // STATUS MANAGEMENT
  // ==================================================

  async updateStatus(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    isActive: boolean,
  ): Promise<MessPlanEntity | null> {
    const document = await this.messPlanModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(messPlanId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            isActive,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? this.toEntity(document) : null;
  }

  async updatePopularity(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    isPopular: boolean,
  ): Promise<MessPlanEntity | null> {
    const document = await this.messPlanModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(messPlanId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            isPopular,
            updatedBy: this.toObjectId(updatedBy),
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? this.toEntity(document) : null;
  }

  // ==================================================
  // SOFT DELETE
  // ==================================================

  async softDelete(
    messPlanId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<MessPlanEntity | null> {
    const now = new Date();

    const document = await this.messPlanModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(messPlanId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: false,
        },
        {
          $set: {
            isDeleted: true,
            isActive: false,
            isPopular: false,
            deletedBy: this.toObjectId(deletedBy),
            deletedAt: now,
            updatedBy: this.toObjectId(deletedBy),
            updatedAt: now,
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? this.toEntity(document) : null;
  }

  // ==================================================
  // RESTORE
  // ==================================================

  async restore(
    messPlanId: string,
    restaurantId: string,
    restoredBy: string,
  ): Promise<MessPlanEntity | null> {
    const now = new Date();

    const document = await this.messPlanModel
      .findOneAndUpdate(
        {
          _id: this.toObjectId(messPlanId),
          restaurantId: this.toObjectId(restaurantId),
          isDeleted: true,
        },
        {
          $set: {
            isDeleted: false,
            isActive: true,
            isPopular: false,
            deletedBy: null,
            deletedAt: null,
            updatedBy: this.toObjectId(restoredBy),
            updatedAt: now,
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    return document ? this.toEntity(document) : null;
  }

  // ==================================================
  // DELETED PLANS
  // ==================================================

  async findDeletedByRestaurant(
    restaurantId: string,
  ): Promise<MessPlanEntity[]> {
    const documents = await this.messPlanModel
      .find({
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: true,
      })
      .sort({ deletedAt: -1 })
      .exec();

    return documents.map((document) => this.toEntity(document));
  }

  async findDeletedPaginated(
    restaurantId: string,
    pagination: MessPlanPaginationOptions,
  ): Promise<MessPlanPaginationResult> {
    return this.findAllPaginated(
      {
        restaurantId,
        isDeleted: true,
      },
      pagination,
    );
  }

  // ==================================================
  // EXISTENCE CHECKS
  // ==================================================

  async existsBySlug(
    restaurantId: string,
    slug: string,
    excludeMessPlanId?: string,
  ): Promise<boolean> {
    const query: mongoose.QueryFilter<IMessPlan> = {
      restaurantId: this.toObjectId(restaurantId),
      slug,
      isDeleted: false,
    };

    if (excludeMessPlanId) {
      query._id = {
        $ne: this.toObjectId(excludeMessPlanId),
      };
    }

    return this.messPlanModel.exists(query).then((result) => result !== null);
  }

  async existsById(messPlanId: string, restaurantId: string): Promise<boolean> {
    const result = await this.messPlanModel
      .exists({
        _id: this.toObjectId(messPlanId),
        restaurantId: this.toObjectId(restaurantId),
        isDeleted: false,
      })
      .exec();

    return result !== null;
  }

  // ==================================================
  // COUNTS
  // ==================================================

  async countByRestaurant(
    restaurantId: string,
    isDeleted = false,
  ): Promise<number> {
    return this.messPlanModel
      .countDocuments({
        restaurantId: this.toObjectId(restaurantId),
        isDeleted,
      })
      .exec();
  }

  async countActiveByRestaurant(restaurantId: string): Promise<number> {
    return this.messPlanModel
      .countDocuments({
        restaurantId: this.toObjectId(restaurantId),
        isActive: true,
        isDeleted: false,
      })
      .exec();
  }
}

import { inject, injectable } from "tsyringe";
import type {
  CreateCategoryPersistenceInput,
  ICategoryRepository,
  UpdateCategoryPersistenceInput,
} from "../../application/interfaces/repository/category.repository.interface.js";
import type { MongoModel } from "../../../../database/types/database.types.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { CategoryQueryDTO } from "../../application/dto/request/fetch-category-list.dto.js";
import type { CategoryEntity } from "../../domain/entities/category.entity.js";
import type { PaginatedCategories } from "../../domain/types/category.types.js";
import { CategoryMapper } from "../mappers/category.mapper.js";
import type { ICategory } from "../model/category.interface.js";
import type mongoose from "mongoose";

@injectable()
export class CategoryRepository implements ICategoryRepository {
  constructor(
    @inject(TOKENS.CATEGORY_MODEL)
    private readonly categoryModel: MongoModel<ICategory>,
  ) {}

  // --------------------------------------------------
  // Private helpers
  // --------------------------------------------------

  private readonly activeFilter = {
    isDeleted: false,
    deletedAt: null,
  };

  private readonly deletedFilter = {
    isDeleted: true,
  };

  private toDomain(document: ICategory | null): CategoryEntity | null {
    if (!document) return null;

    return CategoryMapper.toDomain(document);
  }

  private async findOne(
    filter: mongoose.QueryFilter<ICategory>,
  ): Promise<CategoryEntity | null> {
    const category = await this.categoryModel.findOne(filter).lean().exec();

    return this.toDomain(category as ICategory | null);
  }

  private async findMany(
    filter: mongoose.QueryFilter<ICategory>,
  ): Promise<CategoryEntity[]> {
    const categories = await this.categoryModel
      .find(filter)
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean()
      .exec();

    return categories.map((category) =>
      CategoryMapper.toDomain(category as ICategory),
    );
  }

  private async updateOne(
    filter: mongoose.QueryFilter<ICategory>,
    update: Record<string, unknown>,
  ): Promise<CategoryEntity | null> {
    const category = await this.categoryModel
      .findOneAndUpdate(
        filter,
        { $set: update },
        {
          new: true,
          runValidators: true,
        },
      )
      .lean()
      .exec();

    return this.toDomain(category as ICategory | null);
  }

  // --------------------------------------------------
  // CREATE
  // --------------------------------------------------

  async create(data: CreateCategoryPersistenceInput): Promise<CategoryEntity> {
    const category = await this.categoryModel.create({
      ...data,
      isActive: true,
      isDeleted: false,
      deletedAt: null,
      deletedBy: null,
    });

    return CategoryMapper.toDomain(category);
  }

  // --------------------------------------------------
  // FIND
  // --------------------------------------------------

  async findById(categoryId: string): Promise<CategoryEntity | null> {
    return this.findOne({
      _id: categoryId,
      ...this.activeFilter,
    });
  }

  async findByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null> {
    return this.findOne({
      _id: categoryId,
      restaurantId,
      ...this.activeFilter,
    });
  }

  async findBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<CategoryEntity | null> {
    return this.findOne({
      restaurantId,
      slug,
      ...this.activeFilter,
    });
  }

  async findByRestaurantId(restaurantId: string): Promise<CategoryEntity[]> {
    return this.findMany({
      restaurantId,
      ...this.activeFilter,
    });
  }

  // --------------------------------------------------
  // PAGINATION / SEARCH
  // --------------------------------------------------

  async findAll(
    restaurantId: string,
    query: CategoryQueryDTO,
  ): Promise<PaginatedCategories> {
    const page = Math.max(1, query.page);
    const limit = Math.min(100, Math.max(1, query.limit));
    const skip = (page - 1) * limit;

    const filter: mongoose.QueryFilter<ICategory> = {
      restaurantId,
      ...this.activeFilter,
    };

    if (query.isActive !== undefined) {
      filter.isActive = query.isActive === "true";
    }

    if (query.search?.trim()) {
      const escapedSearch = query.search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { slug: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const [categories, total] = await Promise.all([
      this.categoryModel
        .find(filter)
        .sort({ sortOrder: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),

      this.categoryModel.countDocuments(filter).exec(),
    ]);

    return {
      items: categories.map((category) =>
        CategoryMapper.toDomain(category as ICategory),
      ),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // --------------------------------------------------
  // UPDATE
  // --------------------------------------------------

  async updateById(
    categoryId: string,
    data: UpdateCategoryPersistenceInput,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        ...this.activeFilter,
      },
      data,
    );
  }

  async updateByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
    data: UpdateCategoryPersistenceInput,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        restaurantId,
        ...this.activeFilter,
      },
      data,
    );
  }

  // --------------------------------------------------
  // ACTIVE STATUS
  // --------------------------------------------------

  async updateActiveStatus(
    categoryId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        ...this.activeFilter,
      },
      {
        isActive,
        updatedBy,
      },
    );
  }

  async updateActiveStatusByRestaurantId(
    categoryId: string,
    restaurantId: string,
    isActive: boolean,
    updatedBy: string,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        restaurantId,
        ...this.activeFilter,
      },
      {
        isActive,
        updatedBy,
      },
    );
  }

  // --------------------------------------------------
  // SOFT DELETE
  // --------------------------------------------------

  async softDeleteById(
    categoryId: string,
    deletedBy: string,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        ...this.activeFilter,
      },
      {
        isDeleted: true,
        isActive: false,
        deletedAt: new Date(),
        deletedBy,
      },
    );
  }

  async softDeleteByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        restaurantId,
        ...this.activeFilter,
      },
      {
        isDeleted: true,
        isActive: false,
        deletedAt: new Date(),
        deletedBy,
        updatedBy: deletedBy,
      },
    );
  }

  // --------------------------------------------------
  // RESTORE
  // --------------------------------------------------

  async restoreById(categoryId: string): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        ...this.deletedFilter,
      },
      {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
      },
    );
  }

  async restoreByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null> {
    return this.updateOne(
      {
        _id: categoryId,
        restaurantId,
        ...this.deletedFilter,
      },
      {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
      },
    );
  }

  // --------------------------------------------------
  // FIND DELETED
  // --------------------------------------------------

  async findDeletedById(categoryId: string): Promise<CategoryEntity | null> {
    return this.findOne({
      _id: categoryId,
      ...this.deletedFilter,
    });
  }

  async findDeletedByRestaurantId(
    restaurantId: string,
  ): Promise<CategoryEntity[]> {
    return this.findMany({
      restaurantId,
      ...this.deletedFilter,
    });
  }

  async findDeletedByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<CategoryEntity | null> {
    return this.findOne({
      _id: categoryId,
      restaurantId,
      ...this.deletedFilter,
    });
  }

  // --------------------------------------------------
  // PERMANENT DELETE
  // --------------------------------------------------

  async permanentlyDeleteById(categoryId: string): Promise<boolean> {
    const result = await this.categoryModel
      .deleteOne({
        _id: categoryId,
        ...this.deletedFilter,
      })
      .exec();

    return result.deletedCount === 1;
  }

  async permanentlyDeleteByIdAndRestaurantId(
    categoryId: string,
    restaurantId: string,
  ): Promise<boolean> {
    const result = await this.categoryModel
      .deleteOne({
        _id: categoryId,
        restaurantId,
        ...this.deletedFilter,
      })
      .exec();

    return result.deletedCount === 1;
  }

  // --------------------------------------------------
  // EXISTS / SLUG VALIDATION
  // --------------------------------------------------

  async existsBySlug(restaurantId: string, slug: string): Promise<boolean> {
    return this.categoryModel
      .exists({
        restaurantId,
        slug,
        ...this.activeFilter,
      })
      .then((result) => result !== null);
  }

  async existsBySlugExcludingId(
    restaurantId: string,
    slug: string,
    categoryId: string,
  ): Promise<boolean> {
    return this.categoryModel
      .exists({
        restaurantId,
        slug,
        _id: { $ne: categoryId },
        ...this.activeFilter,
      })
      .then((result) => result !== null);
  }
}

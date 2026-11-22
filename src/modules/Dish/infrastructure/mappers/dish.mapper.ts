import { Types } from "mongoose";
import type { CreateDishDTO } from "../../application/dtos/request/create-dish.dto.js";
import type { UpdateDishDTO } from "../../application/dtos/request/update-dish.dto.js";
import type {
  CustomerDishResponseDTO,
  AdminDishResponseDTO,
} from "../../application/dtos/response/dish-response.dto.js";
import { DishEntity } from "../../domain/entity/dish.entity.js";
import type { IDish } from "../persistence/dist.interface.js";

export class DishMapper {
  // ============================================
  // PERSISTENCE -> ENTITY
  // ============================================

  public static toEntity(dish: IDish & { _id: Types.ObjectId }): DishEntity {
    return new DishEntity({
      id: dish._id.toString(),

      restaurantId: dish.restaurantId.toString(),
      categoryId: dish.categoryId.toString(),

      name: dish.name,
      slug: dish.slug,
      description: dish.description,

      price: dish.price,
      mrp: dish.mrp,

      imageUrl: dish.imageUrl,
      images: [...dish.images],

      vegType: dish.vegType,
      isVeg: dish.isVeg,

      calories: dish.calories,
      protein: dish.protein,
      spiceLevel: dish.spiceLevel,

      prepTimeMinutes: dish.prepTimeMinutes,
      serves: dish.serves,

      ingredients: [...dish.ingredients],
      allergens: [...dish.allergens],

      isAvailable: dish.isAvailable,
      isRecommended: dish.isRecommended,
      sortOrder: dish.sortOrder,

      ratingAvg: dish.ratingAvg,
      ratingCount: dish.ratingCount,
      totalOrdered: dish.totalOrdered,

      createdBy: dish.createdBy.toString(),
      updatedBy: dish.updatedBy?.toString() ?? null,
      deletedBy: dish.deletedBy?.toString() ?? null,

      deletedAt: dish.deletedAt,
      isDeleted: dish.isDeleted,

      createdAt: dish.createdAt ?? new Date(),
      updatedAt: dish.updatedAt ?? new Date(),
    });
  }

  // ============================================
  // ENTITY -> PERSISTENCE
  // ============================================

  public static toPersistence(dish: DishEntity): IDish {
    return {
      restaurantId: new Types.ObjectId(dish.restaurantId),
      categoryId: new Types.ObjectId(dish.categoryId),

      name: dish.name,
      slug: dish.slug,
      description: dish.description,

      price: dish.price,
      mrp: dish.mrp,

      imageUrl: dish.imageUrl,
      images: [...dish.images],

      vegType: dish.vegType,
      isVeg: dish.isVeg,

      calories: dish.calories,
      protein: dish.protein,
      spiceLevel: dish.spiceLevel,

      prepTimeMinutes: dish.prepTimeMinutes,
      serves: dish.serves,

      ingredients: [...dish.ingredients],
      allergens: [...dish.allergens],

      isAvailable: dish.isAvailable,
      isRecommended: dish.isRecommended,
      sortOrder: dish.sortOrder,

      ratingAvg: dish.ratingAvg,
      ratingCount: dish.ratingCount,
      totalOrdered: dish.totalOrdered,

      createdBy: new Types.ObjectId(dish.createdBy),
      updatedBy: dish.updatedBy ? new Types.ObjectId(dish.updatedBy) : null,
      deletedBy: dish.deletedBy ? new Types.ObjectId(dish.deletedBy) : null,

      deletedAt: dish.deletedAt,
      isDeleted: dish.isDeleted,
    };
  }

  // ============================================
  // CREATE DTO -> ENTITY
  // ============================================

  public static createToEntity(
    dto: CreateDishDTO,
    props: {
      id: string;
      restaurantId: string;
      createdBy: string;
      slug: string;
    },
  ): DishEntity {
    const now = new Date();

    return new DishEntity({
      id: props.id,

      restaurantId: props.restaurantId,
      categoryId: dto.categoryId,

      name: dto.name,
      slug: props.slug,
      description: dto.description,

      price: dto.price,
      mrp: dto.mrp,

      imageUrl: dto.imageUrl,
      images: dto.images,

      vegType: dto.vegType,
      isVeg: this.calculateIsVeg(dto.vegType),

      calories: dto.calories,
      protein: dto.protein,
      spiceLevel: dto.spiceLevel,

      prepTimeMinutes: dto.prepTimeMinutes,
      serves: dto.serves,

      ingredients: dto.ingredients,
      allergens: dto.allergens,

      isAvailable: dto.isAvailable,
      isRecommended: dto.isRecommended,
      sortOrder: dto.sortOrder,

      ratingAvg: 0,
      ratingCount: 0,
      totalOrdered: 0,

      createdBy: props.createdBy,
      updatedBy: null,
      deletedBy: null,

      deletedAt: null,
      isDeleted: false,

      createdAt: now,
      updatedAt: now,
    });
  }

  // ============================================
  // UPDATE DTO -> ENTITY
  // ============================================

  public static updateEntity(
    entity: DishEntity,
    dto: UpdateDishDTO,
    updatedBy: string,
  ): DishEntity {
    entity.ensureNotDeleted();

    if (dto.categoryId !== undefined) {
      entity.categoryId = dto.categoryId;
    }

    if (dto.name !== undefined) {
      entity.name = dto.name;
    }

    if (dto.slug !== undefined) {
      entity.slug = dto.slug;
    }

    if (dto.description !== undefined) {
      entity.description = dto.description;
    }

    if (dto.price !== undefined) {
      entity.price = dto.price;
    }

    if (dto.mrp !== undefined) {
      entity.mrp = dto.mrp;
    }

    if (dto.imageUrl !== undefined) {
      entity.imageUrl = dto.imageUrl;
    }

    if (dto.images !== undefined) {
      entity.images = [...dto.images];
    }

    if (dto.vegType !== undefined) {
      entity.vegType = dto.vegType;
      entity.isVeg = this.calculateIsVeg(dto.vegType);
    }

    if (dto.calories !== undefined) {
      entity.calories = dto.calories;
    }

    if (dto.protein !== undefined) {
      entity.protein = dto.protein;
    }

    if (dto.spiceLevel !== undefined) {
      entity.spiceLevel = dto.spiceLevel;
    }

    if (dto.prepTimeMinutes !== undefined) {
      entity.prepTimeMinutes = dto.prepTimeMinutes;
    }

    if (dto.serves !== undefined) {
      entity.serves = dto.serves;
    }

    if (dto.ingredients !== undefined) {
      entity.ingredients = [...dto.ingredients];
    }

    if (dto.allergens !== undefined) {
      entity.allergens = [...dto.allergens];
    }

    entity.updateModifiedBy(updatedBy);
    entity.updatedAt = new Date();

    return entity;
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  private static calculateIsVeg(vegType: DishEntity["vegType"]): boolean {
    return vegType === "veg" || vegType === "jain" || vegType === "vegan";
  }
}

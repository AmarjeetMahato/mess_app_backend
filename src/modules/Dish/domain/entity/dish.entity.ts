import { Types } from "mongoose";
import { VegType } from "../../../../shared/enums/comman.js";
import type { DishEntityProps, SpiceLevel } from "./dish.entity.interface.js";

export class DishEntity {
  public readonly id: string;

  public readonly restaurantId: string;
  public categoryId: string;

  public name: string;
  public slug: string;
  public description: string;

  public price: number;
  public mrp: number;

  public imageUrl: string;
  public images: string[];

  public vegType: VegType;
  public isVeg: boolean;

  public calories: number;
  public protein: string;
  public spiceLevel: SpiceLevel;

  public prepTimeMinutes: number;
  public serves: string;

  public ingredients: string[];
  public allergens: string[];

  public isAvailable: boolean;
  public isRecommended: boolean;
  public sortOrder: number;

  public readonly ratingAvg: number;
  public readonly ratingCount: number;
  public readonly totalOrdered: number;

  public readonly createdBy: string;
  public updatedBy: string | null;
  public deletedBy: string | null;

  public deletedAt: Date | null;
  public isDeleted: boolean;

  public readonly createdAt: Date;
  public updatedAt: Date;

  constructor(props: DishEntityProps) {
    this.id = props.id;

    this.restaurantId = props.restaurantId;
    this.categoryId = props.categoryId;

    this.name = props.name;
    this.slug = props.slug;
    this.description = props.description;

    this.price = props.price;
    this.mrp = props.mrp;

    this.imageUrl = props.imageUrl;
    this.images = [...props.images];

    this.vegType = props.vegType;
    this.isVeg = props.isVeg;

    this.calories = props.calories;
    this.protein = props.protein;
    this.spiceLevel = props.spiceLevel;

    this.prepTimeMinutes = props.prepTimeMinutes;
    this.serves = props.serves;

    this.ingredients = [...props.ingredients];
    this.allergens = [...props.allergens];

    this.isAvailable = props.isAvailable;
    this.isRecommended = props.isRecommended;
    this.sortOrder = props.sortOrder;

    this.ratingAvg = props.ratingAvg;
    this.ratingCount = props.ratingCount;
    this.totalOrdered = props.totalOrdered;

    this.createdBy = props.createdBy;
    this.updatedBy = props.updatedBy;
    this.deletedBy = props.deletedBy;

    this.deletedAt = props.deletedAt;
    this.isDeleted = props.isDeleted;

    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  // ============================================
  // BUSINESS METHODS
  // ============================================

  public updateAvailability(isAvailable: boolean): void {
    this.ensureNotDeleted();
    this.isAvailable = isAvailable;
  }

  public updateRecommendation(isRecommended: boolean): void {
    this.ensureNotDeleted();
    this.isRecommended = isRecommended;
  }

  public updateSortOrder(sortOrder: number): void {
    this.ensureNotDeleted();

    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      throw new Error("Sort order must be a non-negative integer");
    }

    this.sortOrder = sortOrder;
  }

  public markAsDeleted(userId: string): void {
    this.ensureNotDeleted();

    this.isDeleted = true;
    this.isAvailable = false;
    this.deletedBy = userId;
    this.deletedAt = new Date();
  }

  public restore(): void {
    if (!this.isDeleted) {
      throw new Error("Dish is not deleted");
    }

    this.isDeleted = false;
    this.isAvailable = true;
    this.deletedBy = null;
    this.deletedAt = null;
  }

  public updateModifiedBy(userId: string): void {
    this.updatedBy = userId;
  }

  public ensureNotDeleted(): void {
    if (this.isDeleted) {
      throw new Error("Cannot perform operation on a deleted dish");
    }
  }

  public static isVegetarian(vegType: VegType): boolean {
    return vegType === VegType.VEG || vegType === VegType.JAIN;
  }

  public static isVegan(vegType: VegType): boolean {
    return vegType === VegType.VEGAN;
  }

  public static toObjectId(id: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid ObjectId");
    }

    return new Types.ObjectId(id);
  }
}

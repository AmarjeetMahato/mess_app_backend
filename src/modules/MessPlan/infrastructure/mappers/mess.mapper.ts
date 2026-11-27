import { Types } from "mongoose";
import type {
  UserMessPlanResponseDTO,
  AdminMessPlanResponseDTO,
  MessPlanPaginationDTO,
  UserMessPlanListResponseDTO,
  AdminMessPlanListResponseDTO,
} from "../../application/dto/response/mess-plan.response.dto.js";
import type {
  MessPlanProps,
  MealSlot,
} from "../../domain/entities/mess.entity.interface.js";
import { MessPlanEntity } from "../../domain/entities/mess.entity.js";
import type { IMessPlan } from "../models/mess.interface.js";
import type { MessPlanPersistence } from "./mess.mapper.interface.js";

// --------------------------------------------------
// MESS PLAN MAPPER
// --------------------------------------------------

export class MessPlanMapper {
  // ------------------------------------------------
  // OBJECT ID CONVERSION
  // ------------------------------------------------

  private static toObjectId(value: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new Error(`Invalid MongoDB ObjectId: ${value}`);
    }

    return new Types.ObjectId(value);
  }

  // ------------------------------------------------
  // PERSISTENCE TO ENTITY
  // ------------------------------------------------

  static toEntity(document: IMessPlan): MessPlanEntity {
    const props: MessPlanProps = {
      id: document._id.toString(),

      restaurantId: document.restaurantId.toString(),

      name: document.name,
      slug: document.slug,

      mealsPerDay: document.mealsPerDay,
      mealSlots: document.mealSlots as MealSlot[],
      description: document.description,

      monthlyPrice: document.monthlyPrice,
      weeklyPrice: document.weeklyPrice,
      semesterPrice: document.semesterPrice,

      features: document.features,
      isPopular: document.isPopular,
      isActive: document.isActive,
      maxPauseDays: document.maxPauseDays,

      createdBy: document.createdBy.toString(),

      updatedBy: document.updatedBy?.toString() ?? null,

      deletedBy: document.deletedBy?.toString() ?? null,

      deletedAt: document.deletedAt ? new Date(document.deletedAt) : null,

      isDeleted: document.isDeleted,

      createdAt: new Date(document.createdAt),
      updatedAt: new Date(document.updatedAt),
    };

    return MessPlanEntity.create(props);
  }

  // ------------------------------------------------
  // ENTITY TO PERSISTENCE
  // ------------------------------------------------

  static toPersistence(entity: MessPlanEntity): MessPlanPersistence {
    return {
      restaurantId: this.toObjectId(entity.restaurantId),

      name: entity.name,
      slug: entity.slug,

      mealsPerDay: entity.mealsPerDay,
      mealSlots: entity.mealSlots,
      description: entity.description,

      monthlyPrice: entity.monthlyPrice,
      weeklyPrice: entity.weeklyPrice,
      semesterPrice: entity.semesterPrice,

      features: entity.features,
      isPopular: entity.isPopular,
      isActive: entity.isActive,
      maxPauseDays: entity.maxPauseDays,

      createdBy: this.toObjectId(entity.createdBy),

      updatedBy: entity.updatedBy ? this.toObjectId(entity.updatedBy) : null,

      deletedBy: entity.deletedBy ? this.toObjectId(entity.deletedBy) : null,

      deletedAt: entity.deletedAt,

      isDeleted: entity.isDeleted,

      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  // ------------------------------------------------
  // ENTITY TO USER RESPONSE
  // ------------------------------------------------

  static toUserResponse(entity: MessPlanEntity): UserMessPlanResponseDTO {
    return {
      id: entity.id,
      restaurantId: entity.restaurantId,

      name: entity.name,
      slug: entity.slug,

      mealsPerDay: entity.mealsPerDay,
      mealSlots: entity.mealSlots,
      description: entity.description,

      monthlyPrice: entity.monthlyPrice,
      weeklyPrice: entity.weeklyPrice,
      semesterPrice: entity.semesterPrice,

      features: entity.features,
      isPopular: entity.isPopular,
      isActive: entity.isActive,
      maxPauseDays: entity.maxPauseDays,

      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
    };
  }

  // ------------------------------------------------
  // ENTITY TO ADMIN RESPONSE
  // ------------------------------------------------

  static toAdminResponse(entity: MessPlanEntity): AdminMessPlanResponseDTO {
    return {
      ...this.toUserResponse(entity),

      audit: {
        createdBy: entity.createdBy,
        updatedBy: entity.updatedBy,
        deletedBy: entity.deletedBy,

        deletedAt: entity.deletedAt ? entity.deletedAt.toISOString() : null,

        isDeleted: entity.isDeleted,
      },
    };
  }

  // ------------------------------------------------
  // ENTITY ARRAY TO USER RESPONSE
  // ------------------------------------------------

  static toUserResponseList(
    entities: MessPlanEntity[],
  ): UserMessPlanResponseDTO[] {
    return entities.map((entity) => this.toUserResponse(entity));
  }

  // ------------------------------------------------
  // ENTITY ARRAY TO ADMIN RESPONSE
  // ------------------------------------------------

  static toAdminResponseList(
    entities: MessPlanEntity[],
  ): AdminMessPlanResponseDTO[] {
    return entities.map((entity) => this.toAdminResponse(entity));
  }

  // ------------------------------------------------
  // USER PAGINATED RESPONSE
  // ------------------------------------------------

  static toUserPaginatedResponse(
    entities: MessPlanEntity[],
    pagination: MessPlanPaginationDTO,
  ): UserMessPlanListResponseDTO {
    return {
      plans: this.toUserResponseList(entities),
      pagination,
    };
  }

  // ------------------------------------------------
  // ADMIN PAGINATED RESPONSE
  // ------------------------------------------------

  static toAdminPaginatedResponse(
    entities: MessPlanEntity[],
    pagination: MessPlanPaginationDTO,
  ): AdminMessPlanListResponseDTO {
    return {
      plans: this.toAdminResponseList(entities),
      pagination,
    };
  }
}

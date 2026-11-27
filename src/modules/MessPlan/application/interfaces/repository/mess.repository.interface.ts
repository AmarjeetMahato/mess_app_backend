import type { MessPlanEntity } from "../../../domain/entities/mess.entity.js";
import type {
  MessPlanFilter,
  MessPlanPaginationOptions,
  MessPlanPaginationResult,
} from "../../../domain/types/messPlan.repsository.types.js";
import type { CreateMessPlanDTO } from "../../dto/request/mess-plan-create.dto.js";
import type { UpdateMessPlanDTO } from "../../dto/request/mess-plan-update.dto.js";

// --------------------------------------------------
// MESS PLAN REPOSITORY
// --------------------------------------------------

export interface IMessPlanRepository {
  // ================================================
  // CREATE
  // ================================================

  create(
    restaurantId: string,
    createdBy: string,
    data: CreateMessPlanDTO,
  ): Promise<MessPlanEntity>;

  // ================================================
  // READ
  // ================================================

  findById(
    messPlanId: string,
    restaurantId: string,
  ): Promise<MessPlanEntity | null>;

  findBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<MessPlanEntity | null>;

  findAllByRestaurant(restaurantId: string): Promise<MessPlanEntity[]>;

  findActiveByRestaurant(restaurantId: string): Promise<MessPlanEntity[]>;

  // ================================================
  // PAGINATION
  // ================================================

  findAllPaginated(
    filter: MessPlanFilter,
    pagination: MessPlanPaginationOptions,
  ): Promise<MessPlanPaginationResult>;

  // ================================================
  // UPDATE
  // ================================================

  update(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    data: UpdateMessPlanDTO,
  ): Promise<MessPlanEntity | null>;

  // ================================================
  // STATUS MANAGEMENT
  // ================================================

  updateStatus(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    isActive: boolean,
  ): Promise<MessPlanEntity | null>;

  updatePopularity(
    messPlanId: string,
    restaurantId: string,
    updatedBy: string,
    isPopular: boolean,
  ): Promise<MessPlanEntity | null>;

  // ================================================
  // SOFT DELETE
  // ================================================

  softDelete(
    messPlanId: string,
    restaurantId: string,
    deletedBy: string,
  ): Promise<MessPlanEntity | null>;

  restore(
    messPlanId: string,
    restaurantId: string,
    restoredBy: string,
  ): Promise<MessPlanEntity | null>;

  // ================================================
  // ADMIN / TRASH
  // ================================================

  findDeletedByRestaurant(restaurantId: string): Promise<MessPlanEntity[]>;

  findDeletedPaginated(
    restaurantId: string,
    pagination: MessPlanPaginationOptions,
  ): Promise<MessPlanPaginationResult>;

  // ================================================
  // VALIDATION / EXISTENCE
  // ================================================

  existsBySlug(
    restaurantId: string,
    slug: string,
    excludeMessPlanId?: string,
  ): Promise<boolean>;

  existsById(messPlanId: string, restaurantId: string): Promise<boolean>;

  // ================================================
  // COUNTS
  // ================================================

  countByRestaurant(restaurantId: string, isDeleted?: boolean): Promise<number>;

  countActiveByRestaurant(restaurantId: string): Promise<number>;
}

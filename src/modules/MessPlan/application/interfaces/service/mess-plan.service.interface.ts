// --------------------------------------------------
// ADDITIONAL ACTION REQUEST SCHEMAS
// --------------------------------------------------

import type { CreateMessPlanDTO } from "../../dto/request/mess-plan-create.dto.js";
import type {
  RestaurantParamsDTO,
  MessPlanParamsDTO,
} from "../../dto/request/mess-plan-params.dto.js";
import type { MessPlanQueryDTO } from "../../dto/request/mess-plan-query.dto.js";
import type { UpdateMessPlanDTO } from "../../dto/request/mess-plan-update.dto.js";
import type {
  AdminMessPlanResponseDTO,
  UserMessPlanResponseDTO,
  AdminMessPlanListResponseDTO,
  MessPlanCountResponseDTO,
} from "../../dto/response/mess-plan.response.dto.js";

export interface MessPlanStatusDTO {
  isActive: boolean;
}

export interface MessPlanPopularityDTO {
  isPopular: boolean;
}

// --------------------------------------------------
// MESS PLAN SERVICE INTERFACE
// --------------------------------------------------

export interface IMessPlanService {
  // ================================================
  // CREATE MESS PLAN (ADMIN)
  // ================================================

  createMessPlan(
    params: RestaurantParamsDTO,
    createdBy: string,
    data: CreateMessPlanDTO,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // GET MESS PLAN BY ID (ADMIN)
  // ================================================

  getMessPlanById(params: MessPlanParamsDTO): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // GET MESS PLAN BY ID (USER)
  // ================================================

  getUserMessPlanById(
    params: MessPlanParamsDTO,
  ): Promise<UserMessPlanResponseDTO>;

  // ================================================
  // GET MESS PLAN BY SLUG (USER)
  // ================================================

  getMessPlanBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<UserMessPlanResponseDTO>;

  // ================================================
  // GET ALL MESS PLANS (ADMIN)
  // ================================================

  getAllMessPlans(
    params: RestaurantParamsDTO,
    query: MessPlanQueryDTO,
  ): Promise<AdminMessPlanListResponseDTO>;

  // ================================================
  // GET ACTIVE MESS PLANS (USER)
  // ================================================

  getActiveMessPlans(
    params: RestaurantParamsDTO,
  ): Promise<UserMessPlanResponseDTO[]>;

  // ================================================
  // UPDATE MESS PLAN (ADMIN)
  // ================================================

  updateMessPlan(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: UpdateMessPlanDTO,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // UPDATE PLAN STATUS (ADMIN)
  // ================================================

  updateMessPlanStatus(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: MessPlanStatusDTO,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // UPDATE PLAN POPULARITY (ADMIN)
  // ================================================

  updateMessPlanPopularity(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: MessPlanPopularityDTO,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // SOFT DELETE MESS PLAN (ADMIN)
  // ================================================

  deleteMessPlan(
    params: MessPlanParamsDTO,
    deletedBy: string,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // RESTORE MESS PLAN (ADMIN)
  // ================================================

  restoreMessPlan(
    params: MessPlanParamsDTO,
    restoredBy: string,
  ): Promise<AdminMessPlanResponseDTO>;

  // ================================================
  // GET DELETED PLANS (ADMIN)
  // ================================================

  getDeletedMessPlans(
    params: RestaurantParamsDTO,
    query: MessPlanQueryDTO,
  ): Promise<AdminMessPlanListResponseDTO>;

  // ================================================
  // GET MESS PLAN STATISTICS (ADMIN)
  // ================================================

  getMessPlanStatistics(
    params: RestaurantParamsDTO,
  ): Promise<MessPlanCountResponseDTO>;
}

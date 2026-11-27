import { inject, injectable } from "tsyringe";
import type {
  IMessPlanService,
  MessPlanPopularityDTO,
  MessPlanStatusDTO,
} from "../interfaces/service/mess-plan.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IMessPlanRepository } from "../interfaces/repository/mess.repository.interface.js";
import type { CreateMessPlanDTO } from "../dto/request/mess-plan-create.dto.js";
import type {
  RestaurantParamsDTO,
  MessPlanParamsDTO,
} from "../dto/request/mess-plan-params.dto.js";
import type { MessPlanQueryDTO } from "../dto/request/mess-plan-query.dto.js";
import type { UpdateMessPlanDTO } from "../dto/request/mess-plan-update.dto.js";
import type {
  AdminMessPlanResponseDTO,
  UserMessPlanResponseDTO,
  AdminMessPlanListResponseDTO,
  MessPlanCountResponseDTO,
} from "../dto/response/mess-plan.response.dto.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../../../shared/exceptions/index.js";
import { MessPlanMapper } from "../../infrastructure/mappers/mess.mapper.js";

@injectable()
export class MessPlanService implements IMessPlanService {
  constructor(
    @inject(TOKENS.MESSPLAN_REPOSITORY)
    private readonly messRepository: IMessPlanRepository,
  ) {}

  // --------------------------------------------------
  // PRIVATE HELPERS
  // --------------------------------------------------

  private ensureValidObjectId(id: string, fieldName: string): void {
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      throw new BadRequestException(`Invalid ${fieldName}.`);
    }
  }

  private ensureValidParams(params: MessPlanParamsDTO): void {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");
    this.ensureValidObjectId(params.messPlanId, "mess plan ID");
  }

  private async getExistingMessPlan(params: MessPlanParamsDTO) {
    this.ensureValidParams(params);

    const plan = await this.messRepository.findById(
      params.messPlanId,
      params.restaurantId,
    );

    if (!plan || plan.isDeleted) {
      throw new NotFoundException("Mess plan not found.");
    }

    return plan;
  }

  private async ensureSlugAvailable(
    restaurantId: string,
    slug: string,
    excludeMessPlanId?: string,
  ): Promise<void> {
    const exists = await this.messRepository.existsBySlug(
      restaurantId,
      slug,
      excludeMessPlanId,
    );

    if (exists) {
      throw new BadRequestException(
        "A mess plan with this slug already exists in this restaurant.",
      );
    }
  }

  private getPaginationOptions(query: MessPlanQueryDTO) {
    return {
      page: query.page,
      limit: query.limit,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
    };
  }

  private getPaginationResponse(
    currentPage: number,
    limit: number,
    totalItems: number,
  ) {
    const totalPages = Math.ceil(totalItems / limit);

    return {
      currentPage,
      limit,
      totalItems,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1 && totalItems > 0,
    };
  }

  // --------------------------------------------------
  // CREATE MESS PLAN
  // --------------------------------------------------

  async createMessPlan(
    params: RestaurantParamsDTO,
    createdBy: string,
    data: CreateMessPlanDTO,
  ): Promise<AdminMessPlanResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");
    this.ensureValidObjectId(createdBy, "user ID");

    await this.ensureSlugAvailable(params.restaurantId, data.slug);

    const createdPlan = await this.messRepository.create(
      params.restaurantId,
      createdBy,
      data,
    );

    return MessPlanMapper.toAdminResponse(createdPlan);
  }

  // --------------------------------------------------
  // GET MESS PLAN BY ID (ADMIN)
  // --------------------------------------------------

  async getMessPlanById(
    params: MessPlanParamsDTO,
  ): Promise<AdminMessPlanResponseDTO> {
    const plan = await this.getExistingMessPlan(params);

    return MessPlanMapper.toAdminResponse(plan);
  }

  // --------------------------------------------------
  // GET MESS PLAN BY ID (USER)
  // --------------------------------------------------

  async getUserMessPlanById(
    params: MessPlanParamsDTO,
  ): Promise<UserMessPlanResponseDTO> {
    const plan = await this.getExistingMessPlan(params);

    if (!plan.isActive) {
      throw new NotFoundException("Mess plan is not available.");
    }

    return MessPlanMapper.toUserResponse(plan);
  }

  // --------------------------------------------------
  // GET MESS PLAN BY SLUG (USER)
  // --------------------------------------------------

  async getMessPlanBySlug(
    restaurantId: string,
    slug: string,
  ): Promise<UserMessPlanResponseDTO> {
    this.ensureValidObjectId(restaurantId, "restaurant ID");

    if (!slug?.trim()) {
      throw new BadRequestException("Mess plan slug is required.");
    }

    const plan = await this.messRepository.findBySlug(
      restaurantId,
      slug.trim(),
    );

    if (!plan || plan.isDeleted || !plan.isActive) {
      throw new NotFoundException("Mess plan not found.");
    }

    return MessPlanMapper.toUserResponse(plan);
  }

  // --------------------------------------------------
  // GET ALL MESS PLANS (ADMIN)
  // --------------------------------------------------

  async getAllMessPlans(
    params: RestaurantParamsDTO,
    query: MessPlanQueryDTO,
  ): Promise<AdminMessPlanListResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");

    const filter = {
      restaurantId: params.restaurantId,
      isDeleted: false,
      ...(query.name !== undefined && { name: query.name }),
      ...(query.isActive !== undefined && { isActive: query.isActive }),
      ...(query.isPopular !== undefined && { isPopular: query.isPopular }),
      ...(query.search !== undefined && { search: query.search }),
    };

    const pagination = this.getPaginationOptions(query);

    const result = await this.messRepository.findAllPaginated(
      filter,
      pagination,
    );

    return {
      plans: MessPlanMapper.toAdminResponseList(result.data),
      pagination: this.getPaginationResponse(
        result.currentPage,
        result.limit,
        result.totalItems,
      ),
    };
  }
  // --------------------------------------------------
  // GET ACTIVE MESS PLANS (USER)
  // --------------------------------------------------

  async getActiveMessPlans(
    params: RestaurantParamsDTO,
  ): Promise<UserMessPlanResponseDTO[]> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");

    const plans = await this.messRepository.findActiveByRestaurant(
      params.restaurantId,
    );

    const activePlans = plans.filter(
      (plan) => !plan.isDeleted && plan.isActive,
    );

    return MessPlanMapper.toUserResponseList(activePlans);
  }

  // --------------------------------------------------
  // UPDATE MESS PLAN
  // --------------------------------------------------

  async updateMessPlan(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: UpdateMessPlanDTO,
  ): Promise<AdminMessPlanResponseDTO> {
    await this.getExistingMessPlan(params);
    this.ensureValidObjectId(updatedBy, "user ID");

    if (data.slug !== undefined) {
      await this.ensureSlugAvailable(
        params.restaurantId,
        data.slug,
        params.messPlanId,
      );
    }

    const updatedPlan = await this.messRepository.update(
      params.messPlanId,
      params.restaurantId,
      updatedBy,
      data,
    );

    if (!updatedPlan) {
      throw new NotFoundException("Mess plan not found.");
    }

    return MessPlanMapper.toAdminResponse(updatedPlan);
  }

  // --------------------------------------------------
  // UPDATE MESS PLAN STATUS
  // --------------------------------------------------

  async updateMessPlanStatus(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: MessPlanStatusDTO,
  ): Promise<AdminMessPlanResponseDTO> {
    const existingPlan = await this.getExistingMessPlan(params);
    this.ensureValidObjectId(updatedBy, "user ID");

    const updatedPlan = await this.messRepository.updateStatus(
      params.messPlanId,
      params.restaurantId,
      updatedBy,
      data.isActive,
    );

    if (!updatedPlan) {
      throw new NotFoundException("Mess plan not found.");
    }

    // An inactive plan should not remain marked as popular.
    if (!data.isActive && existingPlan.isPopular) {
      const result = await this.messRepository.updatePopularity(
        params.messPlanId,
        params.restaurantId,
        updatedBy,
        false,
      );

      if (!result) {
        throw new NotFoundException("Mess plan not found.");
      }

      return MessPlanMapper.toAdminResponse(result);
    }

    return MessPlanMapper.toAdminResponse(updatedPlan);
  }

  // --------------------------------------------------
  // UPDATE MESS PLAN POPULARITY
  // --------------------------------------------------

  async updateMessPlanPopularity(
    params: MessPlanParamsDTO,
    updatedBy: string,
    data: MessPlanPopularityDTO,
  ): Promise<AdminMessPlanResponseDTO> {
    const existingPlan = await this.getExistingMessPlan(params);
    this.ensureValidObjectId(updatedBy, "user ID");

    if (data.isPopular && !existingPlan.isActive) {
      throw new BadRequestException(
        "An inactive mess plan cannot be marked as popular.",
      );
    }

    const updatedPlan = await this.messRepository.updatePopularity(
      params.messPlanId,
      params.restaurantId,
      updatedBy,
      data.isPopular,
    );

    if (!updatedPlan) {
      throw new NotFoundException("Mess plan not found.");
    }

    return MessPlanMapper.toAdminResponse(updatedPlan);
  }

  // --------------------------------------------------
  // SOFT DELETE MESS PLAN
  // --------------------------------------------------

  async deleteMessPlan(
    params: MessPlanParamsDTO,
    deletedBy: string,
  ): Promise<AdminMessPlanResponseDTO> {
    await this.getExistingMessPlan(params);
    this.ensureValidObjectId(deletedBy, "user ID");

    const deletedPlan = await this.messRepository.softDelete(
      params.messPlanId,
      params.restaurantId,
      deletedBy,
    );

    if (!deletedPlan) {
      throw new NotFoundException("Mess plan not found.");
    }

    return MessPlanMapper.toAdminResponse(deletedPlan);
  }

  // --------------------------------------------------
  // RESTORE MESS PLAN
  // --------------------------------------------------

  async restoreMessPlan(
    params: MessPlanParamsDTO,
    restoredBy: string,
  ): Promise<AdminMessPlanResponseDTO> {
    this.ensureValidParams(params);
    this.ensureValidObjectId(restoredBy, "user ID");

    const restoredPlan = await this.messRepository.restore(
      params.messPlanId,
      params.restaurantId,
      restoredBy,
    );

    if (!restoredPlan) {
      throw new NotFoundException(
        "Deleted mess plan not found or it has already been restored.",
      );
    }

    return MessPlanMapper.toAdminResponse(restoredPlan);
  }

  // --------------------------------------------------
  // GET DELETED MESS PLANS (ADMIN)
  // --------------------------------------------------

  async getDeletedMessPlans(
    params: RestaurantParamsDTO,
    query: MessPlanQueryDTO,
  ): Promise<AdminMessPlanListResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");

    const filter = {
      restaurantId: params.restaurantId,
      isDeleted: true,
      ...(query.name !== undefined && { name: query.name }),
      ...(query.isActive !== undefined && { isActive: query.isActive }),
      ...(query.isPopular !== undefined && { isPopular: query.isPopular }),
      ...(query.search !== undefined && { search: query.search }),
    };

    const pagination = this.getPaginationOptions(query);

    const result = await this.messRepository.findAllPaginated(
      filter,
      pagination,
    );

    return {
      plans: MessPlanMapper.toAdminResponseList(result.data),
      pagination: this.getPaginationResponse(
        result.currentPage,
        result.limit,
        result.totalItems,
      ),
    };
  }
  // --------------------------------------------------
  // MESS PLAN STATISTICS
  // --------------------------------------------------

  async getMessPlanStatistics(
    params: RestaurantParamsDTO,
  ): Promise<MessPlanCountResponseDTO> {
    this.ensureValidObjectId(params.restaurantId, "restaurant ID");

    const [totalPlans, activePlans, deletedPlans] = await Promise.all([
      this.messRepository.countByRestaurant(params.restaurantId, false),
      this.messRepository.countActiveByRestaurant(params.restaurantId),
      this.messRepository.countByRestaurant(params.restaurantId, true),
    ]);

    return {
      totalPlans,
      activePlans,
      deletedPlans,
    };
  }
}

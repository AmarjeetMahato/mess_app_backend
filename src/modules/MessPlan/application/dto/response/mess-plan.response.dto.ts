// --------------------------------------------------
// COMMON MESS PLAN RESPONSE
// --------------------------------------------------

export interface MessPlanResponseDTO {
  id: string;
  restaurantId: string;

  name: "Basic" | "Standard" | "Premium";
  slug: string;

  mealsPerDay: number;
  mealSlots: string[];
  description: string;

  monthlyPrice: number;
  weeklyPrice: number;
  semesterPrice: number;

  features: string[];
  isPopular: boolean;
  isActive: boolean;
  maxPauseDays: number;

  createdAt: string;
  updatedAt: string;
}

// --------------------------------------------------
// USER MESS PLAN RESPONSE
// --------------------------------------------------

export interface UserMessPlanResponseDTO extends MessPlanResponseDTO {}

// --------------------------------------------------
// ADMIN MESS PLAN RESPONSE
// --------------------------------------------------

export interface AdminMessPlanResponseDTO extends MessPlanResponseDTO {
  audit: {
    createdBy: string;
    updatedBy: string | null;
    deletedBy: string | null;
    deletedAt: string | null;
    isDeleted: boolean;
  };
}

// --------------------------------------------------
// PAGINATION RESPONSE
// --------------------------------------------------

export interface MessPlanPaginationDTO {
  currentPage: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// --------------------------------------------------
// USER PAGINATED RESPONSE
// --------------------------------------------------

export interface UserMessPlanListResponseDTO {
  plans: UserMessPlanResponseDTO[];
  pagination: MessPlanPaginationDTO;
}

// --------------------------------------------------
// ADMIN PAGINATED RESPONSE
// --------------------------------------------------

export interface AdminMessPlanListResponseDTO {
  plans: AdminMessPlanResponseDTO[];
  pagination: MessPlanPaginationDTO;
}

export interface MessPlanCountResponseDTO {
  totalPlans: number;
  activePlans: number;
  deletedPlans: number;
}

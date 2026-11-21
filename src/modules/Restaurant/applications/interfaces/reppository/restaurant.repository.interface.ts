import type { RestaurantEntity } from "../../../domain/entites/restauraut.entity.js";
import type {
  RestaurantCreateInput,
  RestaurantQuery,
  PaginatedRestaurants,
  RestaurantUpdateInput,
} from "../../../domain/types/restaurant.repository.types.js";

export interface IRestaurantRepository {
  // Create
  create(data: RestaurantCreateInput): Promise<RestaurantEntity>;

  // Read
  findById(restaurantId: string): Promise<RestaurantEntity | null>;

  findByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
  ): Promise<RestaurantEntity | null>;

  findBySlug(slug: string): Promise<RestaurantEntity | null>;

  findByOwnerId(ownerId: string): Promise<RestaurantEntity[]>;

  findAll(query: RestaurantQuery): Promise<PaginatedRestaurants>;

  // Update restaurant details
  updateById(
    restaurantId: string,
    data: RestaurantUpdateInput,
  ): Promise<RestaurantEntity | null>;

  updateByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
    data: RestaurantUpdateInput,
  ): Promise<RestaurantEntity | null>;

  // Update restaurant availability
  updateOpenStatus(
    restaurantId: string,
    isOpen: boolean,
  ): Promise<RestaurantEntity | null>;

  // Activate / deactivate restaurant
  updateActiveStatus(
    restaurantId: string,
    isActive: boolean,
  ): Promise<RestaurantEntity | null>;

  // Soft delete
  softDeleteById(restaurantId: string): Promise<RestaurantEntity | null>;

  softDeleteByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
  ): Promise<RestaurantEntity | null>;

  // Restore soft-deleted restaurant
  restoreById(restaurantId: string): Promise<RestaurantEntity | null>;

  restoreByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
  ): Promise<RestaurantEntity | null>;

  // Permanent delete
  permanentlyDeleteById(restaurantId: string): Promise<boolean>;

  permanentlyDeleteByIdAndOwnerId(
    restaurantId: string,
    ownerId: string,
  ): Promise<boolean>;

  // Deleted restaurant queries
  findDeletedById(restaurantId: string): Promise<RestaurantEntity | null>;

  findDeletedByOwnerId(ownerId: string): Promise<RestaurantEntity[]>;
}

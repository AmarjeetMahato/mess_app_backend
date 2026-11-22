import type {
  CustomerDishResponseDTO,
  AdminDishResponseDTO,
} from "../../application/dtos/response/dish-response.dto.js";
import type { DishEntity } from "../../domain/entity/dish.entity.js";

export class DishMapperResponse {
  // ============================================
  // ENTITY -> CUSTOMER RESPONSE
  // ============================================

  public static toCustomerResponse(dish: DishEntity): CustomerDishResponseDTO {
    return {
      id: dish.id,

      restaurantId: dish.restaurantId,
      categoryId: dish.categoryId,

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

      createdAt: dish.createdAt,
      updatedAt: dish.updatedAt,
    };
  }

  // ============================================
  // ENTITY -> ADMIN RESPONSE
  // ============================================

  public static toAdminResponse(dish: DishEntity): AdminDishResponseDTO {
    return {
      ...this.toCustomerResponse(dish),

      createdBy: dish.createdBy,
      updatedBy: dish.updatedBy,
      deletedBy: dish.deletedBy,

      deletedAt: dish.deletedAt,
      isDeleted: dish.isDeleted,
    };
  }

  // ============================================
  // ENTITY ARRAY -> CUSTOMER RESPONSE
  // ============================================

  public static toCustomerResponseList(
    dishes: DishEntity[],
  ): CustomerDishResponseDTO[] {
    return dishes.map((dish) => this.toCustomerResponse(dish));
  }

  // ============================================
  // ENTITY ARRAY -> ADMIN RESPONSE
  // ============================================

  public static toAdminResponseList(
    dishes: DishEntity[],
  ): AdminDishResponseDTO[] {
    return dishes.map((dish) => this.toAdminResponse(dish));
  }
}

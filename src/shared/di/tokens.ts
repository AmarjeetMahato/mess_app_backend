import { RestaurantRepository } from "../../modules/Restaurant/infrastructure/repository/restaurant.repository.js";

export const TOKENS = {
  MongoDatabase: Symbol("MongoDatabase"),

  //   User
  USER_REPOSITORY: Symbol("USER_REPOSITORY"),
  USER_SERVICE: Symbol("USER_SERVICE"),

  //Address
  ADDRESS_MODEL: Symbol("ADDRESS_MODEL"),
  ADDRESS_REPOSITORY: Symbol("ADDRESS_REPOSITORY"),
  ADDRESS_SERVICE: Symbol("ADDRESS_SERVICE"),

  // RESTAURANT
  RESTAURANT_MODEL: Symbol("RESTAURANT_MODEL"),
  RESTAURANT_REPOSITORY: Symbol("RESTAURANT_REPOSITORY"),
  RESTAURANT_SERVICE: Symbol("RESTAURANT_SERVICE"),

  // DELIVERY_ZONE
  DELIVERY_ZONE_MODEL: Symbol("DELIVERY_ZONE_MODEL"),
  DELIVERY_ZONE_REPOSITORY: Symbol("DELIVERY_ZONE_REPOSITORY"),
  DELIVERY_ZONE_SERVICE: Symbol("DELIVERY_ZONE_SERVICE"),
} as const;

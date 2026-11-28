// import type { RequestHandler } from "express";
// import { container } from "tsyringe";
// import { TOKENS } from "../../shared/di/tokens.js";
// import { ExtraItemController } from "./presentation/controllers/extraItem.controller.js";
// import { ExtarItemRepository } from "./infrastructure/repository/extraItem.repository.js";
// import { ExtraItemService } from "./application/service/extraItem.service.js";

// export function createExtraItemModule(
//   authenticate: RequestHandler,
//   authorizeAdmin: RequestHandler,
// ) {
//   const extraItemContainer = container.createChildContainer();

//   // Register Mongoose model
//   extraItemContainer.registerInstance(
//     TOKENS.DELIVERY_ZONE_MODEL,
//     DeliveryZoneModel,
//   );

//   // Repository registration
//   extraItemContainer.register(TOKENS.EXTRAITEM_REPOSITORY, {
//     useClass: ExtarItemRepository,
//   });

//   // Service registration
//   extraItemContainer.register(TOKENS.EXTRAITEM_SERVICE, {
//     useClass: ExtraItemService,
//   });

//   // Resolve controller
//   const controller = extraItemContainer.resolve(ExtraItemController);

//   // Create routes
//   const router = createExtraItemModule(
//     controller,
//     authenticate,
//     authorizeAdmin,
//   );

//   return { deliveryZoneRouter: router };
// }

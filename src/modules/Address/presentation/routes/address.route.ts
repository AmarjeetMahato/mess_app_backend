import { Router, type RequestHandler } from "express";
import type { AddressController } from "../controllers/address.controller.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { updateAddressSchema } from "../../application/dto/requests/update-address.dto.js";
import {
  addressParamsSchema,
  addressQuerySchema,
} from "../../application/dto/requests/address-routes.dto.js";
import { createAddressSchema } from "../../application/dto/requests/create-address.dto.js";

export function createAddressRouter(
  controller: AddressController,
  authenticate: RequestHandler,
  authorizeAdmin: RequestHandler,
) {
  const router = Router();

  // All address routes require authentication.
  router.use(authenticate);

  // ADMIN: GET ALL ADDRESSES
  router.get(
    "/admin",
    authorizeAdmin,
    validateRequest(addressQuerySchema, "query"),
    controller.getAllAddresses,
  );

  // USER: CREATE ADDRESS
  router.post(
    "/",
    validateRequest(createAddressSchema, "body"),
    controller.createAddress,
  );

  // USER: GET ALL OWN ADDRESSES
  router.get("/", controller.getUserAddresses);

  // USER: SET DEFAULT ADDRESS
  router.patch(
    "/:addressId/default",
    validateRequest(addressParamsSchema, "params"),
    controller.setDefaultAddress,
  );

  // USER: UPDATE ADDRESS
  router.patch(
    "/:addressId",
    validateRequest(addressParamsSchema, "params"),
    validateRequest(updateAddressSchema, "body"),
    controller.updateAddress,
  );

  // USER: DELETE ADDRESS
  router.delete(
    "/:addressId",
    validateRequest(addressParamsSchema, "params"),
    controller.deleteAddress,
  );

  // USER: GET ADDRESS BY ID
  router.get(
    "/:addressId",
    validateRequest(addressParamsSchema, "params"),
    controller.getAddressById,
  );

  return router;
}

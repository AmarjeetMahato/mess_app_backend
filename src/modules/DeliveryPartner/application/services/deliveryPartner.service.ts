import { inject, injectable } from "tsyringe";
import type { IDeliveryPartnerService } from "../interfaces/service/deliveryPatner.service.interface.js";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryPartnerRepository } from "../interfaces/repository/deliveryPatner.response.interface.js";

@injectable()
export class DeliveryPartnerService implements IDeliveryPartnerService {
  constructor(
    @inject(TOKENS.DELIVERY_PARTNER_REPOSITORY)
    private readonly deliveryPartnerRepository: IDeliveryPartnerRepository,
  ) {}
}

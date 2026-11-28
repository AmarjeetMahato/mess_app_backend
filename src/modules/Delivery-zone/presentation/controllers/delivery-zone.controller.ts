import { inject } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IDeliveryZoneService } from "../../application/interfaces/services/delivery-zone.service.interface.js";

export class DeliveryZoneController {
  constructor(
    @inject(TOKENS.DELIVERY_ZONE_SERVICE)
    private readonly deliveryZoneService: IDeliveryZoneService,
  ) {}
}

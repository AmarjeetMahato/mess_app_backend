import { inject } from "tsyringe";
import { TOKENS } from "../../../../shared/di/tokens.js";
import type { IExtraItemService } from "../../application/interfaces/service/extraItem.service.interface.js";

export class ExtraItemController {
  constructor(
    @inject(TOKENS.EXTRAITEM_SERVICE)
    private readonly extraItemService: IExtraItemService,
  ) {}
}

import type { RequestHandler, Response, NextFunction } from "express";

import type { ParamsDictionary } from "express-serve-static-core";
import type { ParamsQueryRequest } from "./authenticated-request.type.js";

export function publicQueryHandler<
  Params extends ParamsDictionary,
  Query extends object,
>(
  handler: (
    req: ParamsQueryRequest<Params, Query>,
    res: Response,
    next: NextFunction,
  ) => Promise<void>,
): RequestHandler<Params> {
  return (req, res, next) => {
    void handler(
      req as unknown as ParamsQueryRequest<Params, Query>,
      res,
      next,
    ).catch(next);
  };
}

import type { RequestHandler, Response, NextFunction } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { AuthenticatedParamsQueryRequest } from "./authenticated-request.type.js";

// ADMIN QUERY HANDLER

export function authenticatedQueryHandler<
  Params extends ParamsDictionary,
  Query extends object,
>(
  handler: (
    req: AuthenticatedParamsQueryRequest<Params, Query>,
    res: Response,
    next: NextFunction,
  ) => Promise<void>,
): RequestHandler<Params> {
  return (req, res, next) => {
    void handler(
      req as unknown as AuthenticatedParamsQueryRequest<Params, Query>,
      res,
      next,
    ).catch(next);
  };
}

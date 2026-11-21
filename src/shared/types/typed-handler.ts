import type { NextFunction, Request, Response, RequestHandler } from "express";
import type { AuthenticatedQueryRequest } from "./authenticated-request.type.js";

export function asQueryHandler<Query extends object>(
  handler: (
    req: AuthenticatedQueryRequest<Query>,
    res: Response,
    next: NextFunction,
  ) => Promise<void>,
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    return handler(
      req as unknown as AuthenticatedQueryRequest<Query>,
      res,
      next,
    );
  };
}

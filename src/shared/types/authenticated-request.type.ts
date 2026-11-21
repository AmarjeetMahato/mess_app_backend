import type { Request } from "express";
import type { ParamsDictionary } from "express-serve-static-core";

export type AuthenticatedRequest = Request & {
  user: { userId: string };
};

export type AuthenticatedParamsRequest<
  Params extends ParamsDictionary = ParamsDictionary,
> = Request<Params> & {
  user: { userId: string };
};

// Query is POST-VALIDATION, so don't extend ParsedQs
export type AuthenticatedQueryRequest<
  Query extends object = Record<string, unknown>,
> = Omit<Request, "query"> & {
  query: Query;
  user: { userId: string };
};

export type AuthenticatedParamsQueryRequest<
  Params extends ParamsDictionary = ParamsDictionary,
  Query extends object = Record<string, unknown>,
> = Omit<Request, "query"> & {
  params: Params;
  query: Query;
  user: { userId: string };
};

export type ParamsQueryRequest<
  Params extends ParamsDictionary = ParamsDictionary,
  Query extends object = Record<string, unknown>,
> = Omit<Request, "params" | "query"> & {
  params: Params;
  query: Query;
};

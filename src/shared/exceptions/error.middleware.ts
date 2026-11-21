// src/middlewares/error.middleware.ts
import type { Request, Response, NextFunction } from "express";
import { HttpException } from "./http.exception.js";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof HttpException) {
    return res.status(err.status).json(err.toJSON());
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    status: 500,
    code: "INTERNAL_ERROR",
    message: "Something went wrong",
  });
};

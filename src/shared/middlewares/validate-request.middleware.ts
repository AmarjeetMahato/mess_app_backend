import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

type RequestSource = "body" | "params" | "query";

export const validateRequest = (
  schema: ZodType,
  source: RequestSource = "body",
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    if (source === "body") {
      req.body = result.data;
    }

    next();
  };
};

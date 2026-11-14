import type { Express, Request, Response } from "express";
import express from "express";
import { createUserModule } from "../modules/users/user.composition.js";

export class App {
  private readonly app: Express;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private initializeRoutes(): void {
    const { userRouter } = createUserModule();

    this.app.use("/api/v1/users", userRouter);

    this.app.get("/health", (_req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        message: "Server is healthy",
      });
    });
  }

  private initializeErrorHandling(): void {
    // Register your not-found middleware and
    // centralized error handler here.
  }

  public getExpressInstance(): Express {
    return this.app;
  }
}

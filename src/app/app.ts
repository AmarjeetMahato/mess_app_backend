import type { Express, Request, Response } from "express";
import express from "express";

import { createUserModule } from "../modules/users/user.composition.js";
import { createAddressModule } from "../modules/Address/address.composition.js";
import { authenticate } from "../shared/middlewares/auth.middleware.js";
import { authorizeAdmin } from "../shared/middlewares/authorize.middleware.js";
import { createMessPlanModule } from "../modules/MessPlan/messPlan.compostion.js";

const API_PREFIX = "/api/v1";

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
    // Create feature modules
    const { userRouter } = createUserModule();
    const { addressRouter } = createAddressModule(authenticate, authorizeAdmin);
    const { messPlanRoute } = createMessPlanModule(
      authenticate,
      authorizeAdmin,
    );

    // const { planRouter } = createPlanModule();

    // Register feature routes
    this.app.use(`${API_PREFIX}/users`, userRouter);
    this.app.use(`${API_PREFIX}/addresses`, addressRouter);
    this.app.use(`${API_PREFIX}/mess`, messPlanRoute);
    // this.app.use(`${API_PREFIX}/plans`, planRouter);

    // Health check
    this.app.get("/health", (_req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        message: "Server is healthy",
      });
    });
  }

  private initializeErrorHandling(): void {
    // Register not-found middleware
    // Register centralized error handler
  }

  public getExpressInstance(): Express {
    return this.app;
  }
}

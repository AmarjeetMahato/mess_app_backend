import { container } from "tsyringe";

import { TOKENS } from "../shared/di/tokens.js";
import { MongoDatabase } from "./connection/mongodb.connection.js";

export function registerDatabase(): void {
  container.registerSingleton(TOKENS.MongoDatabase, MongoDatabase);
}

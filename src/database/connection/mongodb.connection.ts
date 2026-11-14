import mongoose, { type Connection } from "mongoose";

import { getDatabaseConfig } from "../config/database.config.js";

export class MongoDatabase {
  private connection: Connection;

  constructor() {
    this.connection = mongoose.connection;
  }

  public async connect(): Promise<void> {
    if (this.connection.readyState === 1) {
      return;
    }

    const config = getDatabaseConfig();

    await mongoose.connect(config.uri, {
      autoIndex: config.autoIndex,
      maxPoolSize: config.maxPoolSize,
      minPoolSize: config.minPoolSize,
      serverSelectionTimeoutMS: config.serverSelectionTimeoutMS,
    });

    this.connection = mongoose.connection;

    console.log("MongoDB Atlas connected successfully");
  }

  public async disconnect(): Promise<void> {
    if (this.connection.readyState === 0) {
      return;
    }

    await mongoose.disconnect();

    console.log("MongoDB disconnected successfully");
  }

  public getConnection(): Connection {
    return this.connection;
  }
}

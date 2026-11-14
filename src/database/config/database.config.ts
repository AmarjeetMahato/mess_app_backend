export interface DatabaseConfig {
  readonly uri: string;
  readonly autoIndex: boolean;
  readonly maxPoolSize: number;
  readonly minPoolSize: number;
  readonly serverSelectionTimeoutMS: number;
}

export function getDatabaseConfig(): DatabaseConfig {
  const uri = process.env["MONGODB_URI"];

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  return {
    uri,
    autoIndex: process.env["NODE_ENV"] !== "production",
    maxPoolSize: 10,
    minPoolSize: 2,
    serverSelectionTimeoutMS: 5000,
  };
}

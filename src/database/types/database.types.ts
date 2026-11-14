import type { Connection, HydratedDocument, Model, Types } from "mongoose";

export type MongoConnection = Connection;

export type MongoObjectId = Types.ObjectId;

export type MongoDocument<T> = HydratedDocument<T>;

export type MongoModel<T> = Model<T>;

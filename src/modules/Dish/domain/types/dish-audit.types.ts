import { Types } from "mongoose";

export enum AuditAction {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  RESTORE = "restore",
}

export interface IDishAuditChange {
  oldValue: unknown;
  newValue: unknown;
}

export interface IDishAuditLog {
  dishId: Types.ObjectId;
  restaurantId: Types.ObjectId;
  performedBy: Types.ObjectId;
  action: AuditAction;
  changes?: Record<string, IDishAuditChange>;

  createdAt?: Date;
  updatedAt?: Date;
}

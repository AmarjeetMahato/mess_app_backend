import mongoose, { Document, Schema } from "mongoose";
export interface IOtp extends Document {
  phone: string;
  codeHash: string;
  purpose: "login" | "signup" | "delivery" | "reset";
  attempts: number;
  expiresAt: Date;
  isUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export const otpSchema = new Schema<IOtp>(
  {
    phone: { type: String, required: true, index: true },
    codeHash: { type: String, required: true, select: false },
    purpose: {
      type: String,
      enum: ["login", "signup", "delivery", "reset"],
      default: "login",
    },
    attempts: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: true },
    isUsed: { type: Boolean, default: false },
  },
  { timestamps: true },
);
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

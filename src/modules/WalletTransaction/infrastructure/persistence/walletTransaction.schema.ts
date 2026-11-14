import mongoose, { Document, Schema } from "mongoose";
import {
  WalletTxReason,
  WalletTxType,
} from "../../../../shared/enums/comman.js";
export interface IWalletTransaction extends Document {
  userId: mongoose.Types.ObjectId;
  type: WalletTxType;
  reason: WalletTxReason;
  amount: number;
  balanceAfter: number;
  orderId?: mongoose.Types.ObjectId | null;
  subscriptionId?: mongoose.Types.ObjectId | null;
  paymentId?: mongoose.Types.ObjectId | null;
  description: string;
  referenceId: string;
  createdAt: Date;
  updatedAt: Date;
}
export const walletTransactionSchema = new Schema<IWalletTransaction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: { type: String, enum: Object.values(WalletTxType), required: true },
    reason: {
      type: String,
      enum: Object.values(WalletTxReason),
      required: true,
      index: true,
    },
    amount: { type: Number, required: true, min: 0 },
    balanceAfter: { type: Number, required: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order", default: null },
    subscriptionId: {
      type: Schema.Types.ObjectId,
      ref: "Subscription",
      default: null,
    },
    paymentId: { type: Schema.Types.ObjectId, ref: "Payment", default: null },
    description: { type: String, default: "" },
    referenceId: { type: String, default: "", index: true },
  },
  { timestamps: true },
);
walletTransactionSchema.index({ userId: 1, createdAt: -1 });

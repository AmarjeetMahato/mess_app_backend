import type { Model } from "mongoose";
import {
  walletTransactionSchema,
  type IWalletTransaction,
} from "./walletTransaction.schema.js";
import mongoose from "mongoose";

export const WalletTransaction: Model<IWalletTransaction> =
  mongoose.models["WalletTransaction"] ??
  mongoose.model<IWalletTransaction>(
    "WalletTransaction",
    walletTransactionSchema,
  );

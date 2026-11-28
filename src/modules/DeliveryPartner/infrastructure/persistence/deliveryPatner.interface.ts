import type mongoose from "mongoose";
import type { Document } from "mongoose";

export interface IDeliveryPartner extends Document {
  userId: mongoose.Types.ObjectId;

  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;

  isOnline: boolean;
  isAvailable: boolean;

  currentLat?: number;
  currentLng?: number;

  totalDeliveries: number;
  ratingAvg: number;
  ratingCount: number;

  isVerified: boolean;

  // Audit fields
  createdBy?: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;

  verifiedBy?: mongoose.Types.ObjectId;
  verifiedAt?: Date;

  rejectionReason?: string;

  // Suspension fields
  isSuspended: boolean;
  suspendedBy?: mongoose.Types.ObjectId;
  suspendedAt?: Date;
  suspensionReason?: string;

  createdAt: Date;
  updatedAt: Date;
}

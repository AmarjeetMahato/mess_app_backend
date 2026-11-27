import { Types } from "mongoose";

export type VehicleType = "Bike" | "Scooter" | "Bicycle" | "Other";

export class DeliveryPartnerEntity {
  constructor(
    public readonly id: string,

    public userId: string,

    // Vehicle details
    public vehicleType: VehicleType,
    public vehicleNumber: string,
    public licenseNumber: string,

    // Operational status
    public isOnline: boolean,
    public isAvailable: boolean,

    // Current location
    public currentLat: number | null,
    public currentLng: number | null,

    // Delivery statistics
    public totalDeliveries: number,
    public ratingAvg: number,
    public ratingCount: number,

    // Verification
    public isVerified: boolean,
    public verifiedBy: string | null,
    public verifiedAt: Date | null,
    public rejectionReason: string | null,

    // Suspension
    public isSuspended: boolean,
    public suspendedBy: string | null,
    public suspendedAt: Date | null,
    public suspensionReason: string | null,

    // Audit fields
    public createdBy: string | null,
    public updatedBy: string | null,

    // Timestamps
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {}

  // ==========================================
  // OPERATIONAL STATUS
  // ==========================================

  get canAcceptDelivery(): boolean {
    return (
      this.isOnline && this.isAvailable && this.isVerified && !this.isSuspended
    );
  }

  get hasLocation(): boolean {
    return this.currentLat !== null && this.currentLng !== null;
  }

  // ==========================================
  // LOCATION
  // ==========================================

  updateLocation(latitude: number, longitude: number): void {
    if (latitude < -90 || latitude > 90) {
      throw new Error("Invalid latitude.");
    }

    if (longitude < -180 || longitude > 180) {
      throw new Error("Invalid longitude.");
    }

    this.currentLat = latitude;
    this.currentLng = longitude;
  }

  clearLocation(): void {
    this.currentLat = null;
    this.currentLng = null;
  }

  // ==========================================
  // ONLINE / OFFLINE
  // ==========================================

  goOnline(): void {
    if (!this.isVerified) {
      throw new Error("Delivery partner is not verified.");
    }

    if (this.isSuspended) {
      throw new Error("Suspended delivery partner cannot go online.");
    }

    this.isOnline = true;
  }

  goOffline(): void {
    this.isOnline = false;
    this.isAvailable = false;
  }

  // ==========================================
  // AVAILABILITY
  // ==========================================

  setAvailability(isAvailable: boolean): void {
    if (isAvailable && !this.isOnline) {
      throw new Error("Delivery partner must be online.");
    }

    if (isAvailable && (!this.isVerified || this.isSuspended)) {
      throw new Error("Delivery partner cannot accept deliveries.");
    }

    this.isAvailable = isAvailable;
  }

  // ==========================================
  // VERIFICATION
  // ==========================================

  verify(adminId: string, verifiedAt: Date = new Date()): void {
    this.isVerified = true;
    this.verifiedBy = adminId;
    this.verifiedAt = verifiedAt;
    this.rejectionReason = null;
  }

  reject(reason: string): void {
    this.isVerified = false;
    this.verifiedBy = null;
    this.verifiedAt = null;
    this.rejectionReason = reason;

    this.goOffline();
  }

  // ==========================================
  // SUSPENSION
  // ==========================================

  suspend(
    adminId: string,
    reason: string,
    suspendedAt: Date = new Date(),
  ): void {
    this.isSuspended = true;
    this.suspendedBy = adminId;
    this.suspendedAt = suspendedAt;
    this.suspensionReason = reason;

    this.goOffline();
  }

  reactivate(): void {
    this.isSuspended = false;
    this.suspendedBy = null;
    this.suspendedAt = null;
    this.suspensionReason = null;
  }

  // ==========================================
  // DELIVERY STATISTICS
  // ==========================================

  incrementTotalDeliveries(): void {
    this.totalDeliveries += 1;
  }

  updateRating(newRating: number): void {
    if (newRating < 1 || newRating > 5) {
      throw new Error("Rating must be between 1 and 5.");
    }

    const totalRating = this.ratingAvg * this.ratingCount + newRating;

    this.ratingCount += 1;
    this.ratingAvg = Number((totalRating / this.ratingCount).toFixed(2));
  }

  // ==========================================
  // AUDIT
  // ==========================================

  markUpdated(updatedBy: string): void {
    this.updatedBy = updatedBy;
    this.updatedAt = new Date();
  }
}

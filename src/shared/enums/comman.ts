// Shared enums — single source of truth. Never duplicate these in models.
export enum UserRole {
  CUSTOMER = "customer",
  ADMIN = "admin",
  DELIVERY = "delivery",
  KITCHEN = "kitchen",
  OWNER = "owner",
}
export enum UserStatus {
  ACTIVE = "active",
  BLOCKED = "blocked",
  DELETED = "deleted",
}
export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PREPARING = "preparing",
  READY = "ready",
  PICKED_UP = "picked_up",
  ON_THE_WAY = "on_the_way",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
}
export enum PaymentStatus {
  PENDING = "pending",
  PAID = "paid",
  FAILED = "failed",
  REFUNDED = "refunded",
  PARTIALLY_REFUNDED = "partially_refunded",
}
export enum PaymentMethod {
  UPI = "upi",
  CARD = "card",
  WALLET = "wallet",
  COD = "cod",
  NETBANKING = "netbanking",
}
export enum MealSlot {
  BREAKFAST = "breakfast",
  LUNCH = "lunch",
  DINNER = "dinner",
  SNACKS = "snacks",
}
export enum MealBookingStatus {
  BOOKED = "booked",
  SERVED = "served",
  SKIPPED = "skipped",
  MISSED = "missed",
  CANCELLED = "cancelled",
}
export enum SubscriptionStatus {
  ACTIVE = "active",
  PAUSED = "paused",
  EXPIRED = "expired",
  CANCELLED = "cancelled",
  PENDING = "pending",
}
export enum BillingCycle {
  MONTHLY = "monthly",
  SEMESTER = "semester",
  WEEKLY = "weekly",
}
export enum ComplaintStatus {
  OPEN = "open",
  INVESTIGATING = "investigating",
  RESOLVED = "resolved",
  CLOSED = "closed",
}
export enum ComplaintPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent",
}
export enum DeliveryStatus {
  ASSIGNED = "assigned",
  PICKED_UP = "picked_up",
  ON_THE_WAY = "on_the_way",
  DELIVERED = "delivered",
  FAILED = "failed",
  CANCELLED = "cancelled",
}
export enum WalletTxType {
  CREDIT = "credit",
  DEBIT = "debit",
}
export enum WalletTxReason {
  TOPUP = "topup",
  ORDER_PAYMENT = "order_payment",
  SUBSCRIPTION_PAYMENT = "subscription_payment",
  REFUND = "refund",
  SKIP_CREDIT = "skip_credit",
  COUPON_CASHBACK = "coupon_cashback",
  ADJUSTMENT = "adjustment",
}
export enum NotificationType {
  ORDER = "order",
  SUBSCRIPTION = "subscription",
  PAYMENT = "payment",
  DELIVERY = "delivery",
  PROMO = "promo",
  SYSTEM = "system",
  COMPLAINT = "complaint",
  MENU = "menu",
}
export enum CouponType {
  FLAT = "flat",
  PERCENT = "percent",
}
export enum CouponScope {
  ALL = "all",
  ORDER = "order",
  SUBSCRIPTION = "subscription",
  EXTRA = "extra",
}
export enum VegType {
  VEG = "veg",
  NON_VEG = "non_veg",
  EGG = "egg",
  JAIN = "jain",
  VEGAN = "vegan",
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export function generateOrderNumber(seq: number) {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `ORD-${ymd}-${String(seq).padStart(4, "0")}`;
}

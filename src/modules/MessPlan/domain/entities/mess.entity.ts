import type {
  MessPlanProps,
  MessPlanName,
  MealSlot,
} from "./mess.entity.interface.js";

export class MessPlanEntity {
  private constructor(private readonly props: MessPlanProps) {}

  // --------------------------------------------------
  // FACTORY
  // --------------------------------------------------

  static create(props: MessPlanProps): MessPlanEntity {
    return new MessPlanEntity({
      ...props,
      mealSlots: [...props.mealSlots],
      features: [...props.features],
    });
  }

  // --------------------------------------------------
  // GETTERS
  // --------------------------------------------------

  get id(): string {
    return this.props.id;
  }

  get restaurantId(): string {
    return this.props.restaurantId;
  }

  get name(): MessPlanName {
    return this.props.name;
  }

  get slug(): string {
    return this.props.slug;
  }

  get mealsPerDay(): number {
    return this.props.mealsPerDay;
  }

  get mealSlots(): MealSlot[] {
    return [...this.props.mealSlots];
  }

  get description(): string {
    return this.props.description;
  }

  get monthlyPrice(): number {
    return this.props.monthlyPrice;
  }

  get weeklyPrice(): number {
    return this.props.weeklyPrice;
  }

  get semesterPrice(): number {
    return this.props.semesterPrice;
  }

  get features(): string[] {
    return [...this.props.features];
  }

  get isPopular(): boolean {
    return this.props.isPopular;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get maxPauseDays(): number {
    return this.props.maxPauseDays;
  }

  get createdBy(): string {
    return this.props.createdBy;
  }

  get updatedBy(): string | null {
    return this.props.updatedBy;
  }

  get deletedBy(): string | null {
    return this.props.deletedBy;
  }

  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }

  get isDeleted(): boolean {
    return this.props.isDeleted;
  }

  get createdAt(): Date {
    return new Date(this.props.createdAt);
  }

  get updatedAt(): Date {
    return new Date(this.props.updatedAt);
  }

  // --------------------------------------------------
  // BUSINESS RULES
  // --------------------------------------------------

  get isAvailable(): boolean {
    return this.props.isActive && !this.props.isDeleted;
  }

  get hasBreakfast(): boolean {
    return this.props.mealSlots.includes("breakfast");
  }

  get hasLunch(): boolean {
    return this.props.mealSlots.includes("lunch");
  }

  get hasSnacks(): boolean {
    return this.props.mealSlots.includes("snacks");
  }

  get hasDinner(): boolean {
    return this.props.mealSlots.includes("dinner");
  }

  // --------------------------------------------------
  // STATE MANAGEMENT
  // --------------------------------------------------

  activate(): void {
    if (this.props.isDeleted) {
      throw new Error("Deleted mess plan cannot be activated.");
    }

    this.props.isActive = true;
  }

  deactivate(): void {
    if (this.props.isDeleted) {
      throw new Error("Deleted mess plan cannot be deactivated.");
    }

    this.props.isActive = false;
  }

  markAsPopular(): void {
    if (this.props.isDeleted) {
      throw new Error("Deleted mess plan cannot be marked as popular.");
    }

    this.props.isPopular = true;
  }

  removePopularity(): void {
    this.props.isPopular = false;
  }

  softDelete(deletedBy: string): void {
    if (this.props.isDeleted) {
      throw new Error("Mess plan is already deleted.");
    }

    this.props.isDeleted = true;
    this.props.isActive = false;
    this.props.isPopular = false;
    this.props.deletedBy = deletedBy;
    this.props.deletedAt = new Date();
  }

  restore(): void {
    if (!this.props.isDeleted) {
      throw new Error("Mess plan is not deleted.");
    }

    this.props.isDeleted = false;
    this.props.deletedBy = null;
    this.props.deletedAt = null;
    this.props.isActive = true;
  }

  // --------------------------------------------------
  // AUDIT
  // --------------------------------------------------

  markAsUpdated(updatedBy: string): void {
    if (this.props.isDeleted) {
      throw new Error("Deleted mess plan cannot be updated.");
    }

    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  // --------------------------------------------------
  // SERIALIZATION
  // --------------------------------------------------

  toObject(): MessPlanProps {
    return {
      ...this.props,
      mealSlots: [...this.props.mealSlots],
      features: [...this.props.features],
      createdAt: new Date(this.props.createdAt),
      updatedAt: new Date(this.props.updatedAt),
      deletedAt: this.props.deletedAt ? new Date(this.props.deletedAt) : null,
    };
  }
}

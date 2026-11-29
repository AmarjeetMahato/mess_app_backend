import type {
  ExtraItemCategory,
  ExtraItemEntityProps,
} from "./extra-item.entity.interface.js";

export class ExtraItemEntity {
  constructor(private readonly props: ExtraItemEntityProps) {
    this.validate();
  }

  // -----------------------------------------
  // GETTERS
  // -----------------------------------------

  get id(): string {
    return this.props.id;
  }

  get restaurantId(): string {
    return this.props.restaurantId;
  }

  get name(): string {
    return this.props.name;
  }

  get price(): number {
    return this.props.price;
  }

  get imageUrl(): string {
    return this.props.imageUrl;
  }

  get category(): ExtraItemCategory {
    return this.props.category;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get stock(): number {
    return this.props.stock;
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
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  // -----------------------------------------
  // DOMAIN METHODS
  // -----------------------------------------

  updateDetails(
    data: Partial<
      Pick<
        ExtraItemEntityProps,
        "name" | "price" | "imageUrl" | "category" | "stock"
      >
    >,
    updatedBy: string,
  ): void {
    this.ensureNotDeleted();

    if (data.name !== undefined) {
      this.validateName(data.name);
      this.props.name = data.name.trim();
    }

    if (data.price !== undefined) {
      this.validatePrice(data.price);
      this.props.price = data.price;
    }

    if (data.imageUrl !== undefined) {
      this.props.imageUrl = data.imageUrl.trim();
    }

    if (data.category !== undefined) {
      this.props.category = data.category;
    }

    if (data.stock !== undefined) {
      this.validateStock(data.stock);
      this.props.stock = data.stock;
    }

    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  activate(updatedBy: string): void {
    this.ensureNotDeleted();

    this.props.isActive = true;
    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  deactivate(updatedBy: string): void {
    this.ensureNotDeleted();

    this.props.isActive = false;
    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  updateStock(stock: number, updatedBy: string): void {
    this.ensureNotDeleted();
    this.validateStock(stock);

    this.props.stock = stock;
    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  hasStock(quantity = 1): boolean {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }

    return this.props.stock === -1 || this.props.stock >= quantity;
  }

  reduceStock(quantity: number, updatedBy: string): void {
    this.ensureNotDeleted();

    if (!this.hasStock(quantity)) {
      throw new Error("Insufficient extra item stock");
    }

    // -1 represents unlimited stock.
    if (this.props.stock !== -1) {
      this.props.stock -= quantity;
    }

    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  increaseStock(quantity: number, updatedBy: string): void {
    this.ensureNotDeleted();

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }

    // Unlimited stock remains unlimited.
    if (this.props.stock !== -1) {
      this.props.stock += quantity;
    }

    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  softDelete(deletedBy: string): void {
    this.ensureNotDeleted();

    this.props.isDeleted = true;
    this.props.isActive = false;
    this.props.deletedBy = deletedBy;
    this.props.deletedAt = new Date();
    this.props.updatedBy = deletedBy;
    this.props.updatedAt = new Date();
  }

  restore(updatedBy: string): void {
    if (!this.props.isDeleted) {
      throw new Error("Extra item is not deleted");
    }

    this.props.isDeleted = false;
    this.props.isActive = false;
    this.props.deletedBy = null;
    this.props.deletedAt = null;
    this.props.updatedBy = updatedBy;
    this.props.updatedAt = new Date();
  }

  // -----------------------------------------
  // DOMAIN VALIDATION
  // -----------------------------------------

  private validate(): void {
    this.validateName(this.props.name);
    this.validatePrice(this.props.price);
    this.validateStock(this.props.stock);

    if (!this.props.id || !this.props.restaurantId) {
      throw new Error("Extra item ID and restaurant ID are required");
    }

    if (!this.props.createdBy) {
      throw new Error("Created by user ID is required");
    }

    if (!this.props.updatedBy && this.props.updatedBy !== null) {
      throw new Error("Invalid updatedBy value");
    }

    if (!this.props.imageUrl) {
      this.props.imageUrl = "";
    }
  }

  private validateName(name: string): void {
    if (!name || name.trim().length < 2 || name.trim().length > 100) {
      throw new Error("Extra item name must contain 2 to 100 characters");
    }
  }

  private validatePrice(price: number): void {
    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Extra item price must be a non-negative number");
    }
  }

  private validateStock(stock: number): void {
    if (!Number.isInteger(stock) || stock < -1) {
      throw new Error("Stock must be -1 or a non-negative integer");
    }
  }

  private ensureNotDeleted(): void {
    if (this.props.isDeleted) {
      throw new Error("Cannot modify a deleted extra item");
    }
  }

  // -----------------------------------------
  // SAFE SNAPSHOT
  // -----------------------------------------

  toObject(): Readonly<ExtraItemEntityProps> {
    return {
      ...this.props,
    };
  }
}

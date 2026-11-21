export interface RestaurantEntityProps {
  id: string;
  name: string;
  slug: string;
  description: string;
  ownerId: string;
  phone: string;
  address: string;
  zoneCodes: string[];
  isOpen: boolean;
  isActive: boolean;
  openingTime: string;
  closingTime: string;
  avgPrepMinutes: number;
  deliveryFee: number;
  minOrderValue: number;
  ratingAvg: number;
  ratingCount: number;
  imageUrl: string;
  isDeleted: boolean;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class RestaurantEntity {
  constructor(private readonly props: RestaurantEntityProps) {}

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get slug(): string {
    return this.props.slug;
  }

  get description(): string {
    return this.props.description;
  }

  get ownerId(): string {
    return this.props.ownerId;
  }

  get phone(): string {
    return this.props.phone;
  }

  get address(): string {
    return this.props.address;
  }

  get zoneCodes(): string[] {
    return [...this.props.zoneCodes];
  }

  get isOpen(): boolean {
    return this.props.isOpen;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get openingTime(): string {
    return this.props.openingTime;
  }

  get closingTime(): string {
    return this.props.closingTime;
  }

  get avgPrepMinutes(): number {
    return this.props.avgPrepMinutes;
  }

  get deliveryFee(): number {
    return this.props.deliveryFee;
  }

  get minOrderValue(): number {
    return this.props.minOrderValue;
  }

  get ratingAvg(): number {
    return this.props.ratingAvg;
  }

  get ratingCount(): number {
    return this.props.ratingCount;
  }

  get imageUrl(): string {
    return this.props.imageUrl;
  }

  get isDeleted(): boolean {
    return this.props.isDeleted;
  }

  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}

export interface GeoCoordinates {
  type: "Polygon";
  coordinates: number[][][];
}

export interface DeliveryZoneEntityProps {
  id: string;
  code: string;
  name: string;
  description: string;

  city: string;
  state: string;
  country: string;

  postalCodes: string[];
  boundary: GeoCoordinates;

  deliveryFee: number;
  freeDeliveryAbove: number | null;
  minimumOrderAmount: number;

  estimatedDeliveryMinutes: number;
  priority: number;

  isActive: boolean;

  deletedAt: Date | null;
  deletedBy: string | null;

  createdAt: Date;
  updatedAt: Date;
}

export class DeliveryZoneEntity {
  constructor(public readonly props: DeliveryZoneEntityProps) {}

  get id(): string {
    return this.props.id;
  }

  get code(): string {
    return this.props.code;
  }

  get name(): string {
    return this.props.name;
  }

  get city(): string {
    return this.props.city;
  }

  get postalCodes(): string[] {
    return this.props.postalCodes;
  }

  get boundary(): GeoCoordinates {
    return this.props.boundary;
  }

  get deliveryFee(): number {
    return this.props.deliveryFee;
  }

  get freeDeliveryAbove(): number | null {
    return this.props.freeDeliveryAbove;
  }

  get minimumOrderAmount(): number {
    return this.props.minimumOrderAmount;
  }

  get estimatedDeliveryMinutes(): number {
    return this.props.estimatedDeliveryMinutes;
  }

  get priority(): number {
    return this.props.priority;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }

  get deletedBy(): string | null {
    return this.props.deletedBy;
  }
}

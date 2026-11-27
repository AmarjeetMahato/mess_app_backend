import type {
  AddressEntityProps,
  AddressLabel,
} from "./address.entity.interface.js";

export class AddressEntity {
  constructor(public readonly props: AddressEntityProps) {}

  get id(): string {
    return this.props.id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get label(): AddressLabel {
    return this.props.label;
  }

  get receiverName(): string {
    return this.props.receiverName;
  }

  get receiverPhone(): string {
    return this.props.receiverPhone;
  }

  get addressLine1(): string {
    return this.props.addressLine1;
  }

  get addressLine2(): string {
    return this.props.addressLine2;
  }

  get hostel(): string {
    return this.props.hostel;
  }

  get room(): string {
    return this.props.room;
  }

  get landmark(): string {
    return this.props.landmark;
  }

  get city(): string {
    return this.props.city;
  }

  get state(): string {
    return this.props.state;
  }

  get postalCode(): string {
    return this.props.postalCode;
  }

  get country(): string {
    return this.props.country;
  }

  get latitude(): number | undefined {
    return this.props.latitude;
  }

  get longitude(): number | undefined {
    return this.props.longitude;
  }

  get zoneCode(): string {
    return this.props.zoneCode;
  }

  get isDefault(): boolean {
    return this.props.isDefault;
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

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}

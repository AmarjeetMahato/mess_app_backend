export interface AdminAddressResponse {
  id: string;
  userId: string;

  label: string;

  receiverName: string;
  receiverPhone: string;

  addressLine1: string;
  addressLine2: string;
  hostel: string;
  room: string;
  landmark: string;

  city: string;
  state: string;
  postalCode: string;
  country: string;

  latitude?: number;
  longitude?: number;

  zoneCode: string;

  isDefault: boolean;
  isActive: boolean;

  deletedAt: Date | null;
  deletedBy: string | null;

  createdAt: Date;
  updatedAt: Date;
}

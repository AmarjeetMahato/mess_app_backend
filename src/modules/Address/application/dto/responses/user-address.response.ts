export interface UserAddressResponse {
  id: string;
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

  isDefault: boolean;

  createdAt: Date;
  updatedAt: Date;
}

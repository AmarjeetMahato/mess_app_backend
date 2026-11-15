import type { Request } from "express";

export type AuthenticatedRequest = Request & {
  user: {
    userId: string;
  };
};

export type AuthenticatedAddressRequest = Request<{
  addressId: string;
}> & {
  user: {
    userId: string;
  };
};

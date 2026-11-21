// src/errors/business.exception.ts

import { HttpException } from "./http.exception.js";

export class TokenExpiredException extends HttpException {
  constructor(message = "Token expired") {
    super(401, message, { code: "TOKEN_EXPIRED" });
  }
}

export class AccountSuspendedException extends HttpException {
  constructor(message = "Account is suspended") {
    super(403, message, { code: "ACCOUNT_SUSPENDED" });
  }
}

export class PaymentRequiredException extends HttpException {
  constructor(message = "Payment required") {
    super(402, message, { code: "PAYMENT_REQUIRED" });
  }
}

export class DatabaseException extends HttpException {
  constructor(message = "Database error") {
    super(500, message, { code: "DATABASE_ERROR" });
  }
}

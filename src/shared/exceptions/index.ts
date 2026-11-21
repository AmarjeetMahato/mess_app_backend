import { HttpException, type HttpExceptionOptions } from "./http.exception.js";

// 400
export class BadRequestException extends HttpException {
  constructor(message = "Bad request", options: HttpExceptionOptions = {}) {
    super(400, message, { code: "BAD_REQUEST", ...options });
  }
}

// 401
export class UnauthorizedException extends HttpException {
  constructor(message = "Unauthorized", options: HttpExceptionOptions = {}) {
    super(401, message, { code: "UNAUTHORIZED", ...options });
  }
}

// 403
export class ForbiddenException extends HttpException {
  constructor(message = "Forbidden", options: HttpExceptionOptions = {}) {
    super(403, message, { code: "FORBIDDEN", ...options });
  }
}

// 404
export class NotFoundException extends HttpException {
  constructor(
    message = "Resource not found",
    options: HttpExceptionOptions = {},
  ) {
    super(404, message, { code: "NOT_FOUND", ...options });
  }
}

// 405
export class MethodNotAllowedException extends HttpException {
  constructor(
    message = "Method not allowed",
    options: HttpExceptionOptions = {},
  ) {
    super(405, message, { code: "METHOD_NOT_ALLOWED", ...options });
  }
}

// 408
export class RequestTimeoutException extends HttpException {
  constructor(message = "Request timeout", options: HttpExceptionOptions = {}) {
    super(408, message, { code: "REQUEST_TIMEOUT", ...options });
  }
}

// 409
export class ConflictException extends HttpException {
  constructor(
    message = "Resource already exists",
    options: HttpExceptionOptions = {},
  ) {
    super(409, message, { code: "CONFLICT", ...options });
  }
}

// 410
export class GoneException extends HttpException {
  constructor(
    message = "Resource is no longer available",
    options: HttpExceptionOptions = {},
  ) {
    super(410, message, { code: "GONE", ...options });
  }
}

// 413
export class PayloadTooLargeException extends HttpException {
  constructor(
    message = "Payload too large",
    options: HttpExceptionOptions = {},
  ) {
    super(413, message, { code: "PAYLOAD_TOO_LARGE", ...options });
  }
}

// 422 - Most used for validation
export class ValidationException extends HttpException {
  constructor(
    message = "Validation failed",
    options: HttpExceptionOptions = {},
  ) {
    super(422, message, { code: "VALIDATION_ERROR", ...options });
  }
}

export class UnprocessableEntityException extends ValidationException {}

// 429
export class TooManyRequestsException extends HttpException {
  constructor(
    message = "Too many requests, please try again later",
    options: HttpExceptionOptions = {},
  ) {
    super(429, message, { code: "TOO_MANY_REQUESTS", ...options });
  }
}

// 500
export class InternalServerErrorException extends HttpException {
  constructor(
    message = "Internal server error",
    options: HttpExceptionOptions = {},
  ) {
    super(500, message, { code: "INTERNAL_ERROR", ...options });
  }
}

// 502
export class BadGatewayException extends HttpException {
  constructor(message = "Bad gateway", options: HttpExceptionOptions = {}) {
    super(502, message, { code: "BAD_GATEWAY", ...options });
  }
}

// 503
export class ServiceUnavailableException extends HttpException {
  constructor(
    message = "Service unavailable",
    options: HttpExceptionOptions = {},
  ) {
    super(503, message, { code: "SERVICE_UNAVAILABLE", ...options });
  }
}

// 504
export class GatewayTimeoutException extends HttpException {
  constructor(message = "Gateway timeout", options: HttpExceptionOptions = {}) {
    super(504, message, { code: "GATEWAY_TIMEOUT", ...options });
  }
}

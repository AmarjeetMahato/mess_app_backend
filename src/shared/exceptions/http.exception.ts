// src/errors/http.exception.ts

export interface HttpExceptionOptions {
  code?: string;
  details?: unknown;
}

export class HttpException extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details: unknown;
  public readonly isOperational: boolean = true;

  constructor(
    status: number,
    message: string,
    options: HttpExceptionOptions = {},
  ) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.code = options.code ?? `ERR_${status}`;
    this.details = options.details ?? null;

    // Keeps proper stack trace in V8
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      success: false,
      status: this.status,
      code: this.code,
      message: this.message,
      details: this.details,
    };
  }
}

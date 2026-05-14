/**
 * Error codes matching HTTP status codes
 * Following Cal.com pattern
 */
export const ErrorCode = {
  // Client errors (4xx)
  BadRequest: "BAD_REQUEST",
  Unauthorized: "UNAUTHORIZED",
  Forbidden: "FORBIDDEN",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  UnprocessableEntity: "UNPROCESSABLE_ENTITY",
  TooManyRequests: "TOO_MANY_REQUESTS",

  // Server errors (5xx)
  InternalServerError: "INTERNAL_SERVER_ERROR",
  NotImplemented: "NOT_IMPLEMENTED",
  ServiceUnavailable: "SERVICE_UNAVAILABLE",
} as const
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode]

/**
 * Custom error class with HTTP status code
 * Following Cal.com's ErrorWithCode pattern
 */
export class ErrorWithCode extends Error {
  public readonly statusCode: number

  constructor(
    public readonly code: ErrorCode,
    message: string,
    statusCode?: number
  ) {
    super(message)
    this.name = "ErrorWithCode"
    this.statusCode = statusCode || this.getDefaultStatusCode(code)

    // Maintains proper stack trace for where our error was thrown
    Error.captureStackTrace(this, ErrorWithCode)
  }

  private getDefaultStatusCode(code: ErrorCode): number {
    const statusCodeMap: Record<ErrorCode, number> = {
      [ErrorCode.BadRequest]: 400,
      [ErrorCode.Unauthorized]: 401,
      [ErrorCode.Forbidden]: 403,
      [ErrorCode.NotFound]: 404,
      [ErrorCode.Conflict]: 409,
      [ErrorCode.UnprocessableEntity]: 422,
      [ErrorCode.TooManyRequests]: 429,
      [ErrorCode.InternalServerError]: 500,
      [ErrorCode.NotImplemented]: 501,
      [ErrorCode.ServiceUnavailable]: 503,
    }

    return statusCodeMap[code] || 500
  }

  /**
   * Factory methods for common errors
   * Makes error creation more consistent
   */
  static Factory = {
    BadRequest: (message: string) =>
      new ErrorWithCode(ErrorCode.BadRequest, message, 400),

    Unauthorized: (message = "Authentication required") =>
      new ErrorWithCode(ErrorCode.Unauthorized, message, 401),

    Forbidden: (message = "Permission denied") =>
      new ErrorWithCode(ErrorCode.Forbidden, message, 403),

    NotFound: (resource: string) =>
      new ErrorWithCode(ErrorCode.NotFound, `${resource} not found`, 404),

    Conflict: (message: string) =>
      new ErrorWithCode(ErrorCode.Conflict, message, 409),

    UnprocessableEntity: (message: string) =>
      new ErrorWithCode(ErrorCode.UnprocessableEntity, message, 422),

    TooManyRequests: (message = "Too many requests, please try again later") =>
      new ErrorWithCode(ErrorCode.TooManyRequests, message, 429),

    InternalServerError: (message = "An internal error occurred") =>
      new ErrorWithCode(ErrorCode.InternalServerError, message, 500),
  }
}

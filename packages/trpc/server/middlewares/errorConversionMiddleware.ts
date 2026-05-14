import { TRPCError } from '@trpc/server'
import { middleware } from '../trpc.ts'
import { ErrorWithCode } from '@makersaigon/lib/errors'
import { ErrorCode } from '@makersaigon/lib/errorCodes'

type TRPCErrorCode =
  | "PARSE_ERROR"
  | "BAD_REQUEST"
  | "INTERNAL_SERVER_ERROR"
  | "NOT_IMPLEMENTED"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "METHOD_NOT_SUPPORTED"
  | "TIMEOUT"
  | "CONFLICT"
  | "PRECONDITION_FAILED"
  | "PAYLOAD_TOO_LARGE"
  | "UNPROCESSABLE_CONTENT"
  | "TOO_MANY_REQUESTS"
  | "CLIENT_CLOSED_REQUEST";

/**
 * Maps HTTP status code to tRPC error code
 * Following Cal.com's pattern
 */
function httpStatusToTrpcCode(status: number): TRPCErrorCode {
  switch (status) {
    case 400:
      return "BAD_REQUEST";
    case 401:
      return "UNAUTHORIZED";
    case 403:
      return "FORBIDDEN";
    case 404:
      return "NOT_FOUND";
    case 405:
      return "METHOD_NOT_SUPPORTED";
    case 408:
      return "TIMEOUT";
    case 409:
      return "CONFLICT";
    case 412:
      return "PRECONDITION_FAILED";
    case 413:
      return "PAYLOAD_TOO_LARGE";
    case 422:
      return "UNPROCESSABLE_CONTENT";
    case 429:
      return "TOO_MANY_REQUESTS";
    case 499:
      return "CLIENT_CLOSED_REQUEST";
    case 501:
      return "NOT_IMPLEMENTED";
    default:
      return "INTERNAL_SERVER_ERROR";
  }
}

/**
 * Maps ErrorCode to HTTP status code
 */
function getHttpStatusCode(error: ErrorWithCode): number {
  switch (error.code) {
    case ErrorCode.BadRequest:
      return 400;
    case ErrorCode.Unauthorized:
    case ErrorCode.IncorrectEmailPassword:
    case ErrorCode.UserNotFound:
    case ErrorCode.IncorrectPassword:
      return 401;
    case ErrorCode.Forbidden:
    case ErrorCode.InsufficientPermissions:
      return 403;
    case ErrorCode.NotFound:
    case ErrorCode.ProjectNotFound:
    case ErrorCode.TeamNotFound:
    case ErrorCode.ApiKeyNotFound:
    case ErrorCode.MembershipNotFound:
      return 404;
    case ErrorCode.RateLimitExceeded:
      return 429;
    default:
      return 500;
  }
}

/**
 * Converts ErrorWithCode to TRPCError
 * Following Cal.com's error conversion pattern
 */
export function convertErrorWithCodeToTRPCError(cause: unknown) {
  if (cause instanceof ErrorWithCode) {
    const statusCode = getHttpStatusCode(cause);
    return new TRPCError({
      code: httpStatusToTrpcCode(statusCode),
      message: cause.message ?? "",
      cause: cause,
    });
  }

  return cause;
}

/**
 * Middleware that catches errors thrown by other layers and converts them to TRPCError.
 * Following Cal.com's exact pattern.
 */
export const errorConversionMiddleware = middleware(async ({ next }) => {
  try {
    return await next();
  } catch (e) {
    throw convertErrorWithCodeToTRPCError(e);
  }
});

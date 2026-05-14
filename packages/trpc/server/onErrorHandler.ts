import { getHTTPStatusCodeFromError } from '@trpc/server/http'
import type { TRPCError } from '@trpc/server'

/**
 * Global tRPC error handler
 * Following Cal.com's multi-layer error pipeline pattern
 *
 * Features:
 * - Selective logging (only 5xx server errors)
 * - Structured error logging with context
 * - Ready for error tracking integration (Sentry, etc.)
 *
 * Error codes:
 * - 4xx: Client errors (not logged - expected failures)
 * - 5xx: Server errors (logged - unexpected failures)
 */

interface OnErrorOptions {
  error: TRPCError
  path?: string
  type: 'query' | 'mutation' | 'subscription' | 'unknown'
  ctx?: any
  req?: any
}

export function onErrorHandler({ error, path, type, ctx }: OnErrorOptions) {
  const statusCode = getHTTPStatusCodeFromError(error)

  // Only log server errors (5xx) - these are unexpected failures
  if (statusCode >= 500) {
    console.error('[tRPC Error]', {
      path,
      type,
      code: error.code,
      message: error.message,
      cause: error.cause,
      statusCode,
      userId: ctx?.userId,
      timestamp: new Date().toISOString(),
    })

    // Optional: Send to error tracking service
    // Example: Sentry.captureException(error, {
    //   tags: { path, type, code: error.code },
    //   user: ctx?.userId ? { id: ctx.userId } : undefined,
    // })
  }

  // Client errors (4xx) are expected and not logged
  // These include validation errors, auth errors, not found, etc.
}

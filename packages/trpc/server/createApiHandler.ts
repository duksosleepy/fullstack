import { fetchRequestHandler } from '@trpc/server/adapters/fetch'
import type { AnyRouter } from '@trpc/server'
import { createContext } from './createContext.ts'
import { onErrorHandler } from './onErrorHandler.ts'

/**
 * Creates a tRPC API handler for a specific router
 * Following Cal.com's multi-endpoint pattern
 *
 * Features:
 * - Per-endpoint routing for better code splitting
 * - Configurable batching
 * - Error handling with structured logging
 * - Cache control headers
 *
 * @param router - The tRPC router to handle requests for
 * @param endpoint - The endpoint path (e.g., '/api/trpc/auth')
 */
export function createApiHandler(router: AnyRouter, endpoint: string) {
  return async (request: Request) => {
    return fetchRequestHandler({
      endpoint,
      req: request,
      router,
      createContext,
      onError: onErrorHandler,
      batching: {
        enabled: true,
      },
    })
  }
}

/**
 * Response meta configuration for cache control
 * Following Cal.com pattern with endpoint-specific caching
 */
export const responseMeta = ({ type, errors }: any) => {
  // Only cache successful query responses
  if (type === 'query' && errors.length === 0) {
    return {
      headers: {
        'Cache-Control': 'max-age=60, stale-while-revalidate=300',
      },
    }
  }

  // Don't cache mutations or errors
  return {
    headers: {
      'Cache-Control': 'no-cache',
    },
  }
}

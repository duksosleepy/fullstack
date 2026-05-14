import { middleware } from '../trpc.ts'

/**
 * Performance monitoring middleware
 * Logs execution time for each procedure (optional)
 *
 * Following Cal.com pattern
 */
const perfMiddleware = middleware(async ({ path, type, next }) => {
  const start = Date.now()

  const result = await next()

  const duration = Date.now() - start

  // Only log slow queries in production (> 1000ms)
  if (process.env.NODE_ENV === 'production' && duration > 1000) {
    console.warn(`[TRPC] Slow ${type} ${path}: ${duration}ms`)
  }

  // In development, log all queries
  if (process.env.NODE_ENV === 'development') {
    console.log(`[TRPC] ${type} ${path}: ${duration}ms`)
  }

  return result
})

export default perfMiddleware

import { initTRPC } from '@trpc/server'
import superjson from 'superjson'
import { ZodError } from 'zod'
import type { Context } from './createContext.ts'
import { randomBytes } from 'node:crypto'

export type TrpcRouteMeta = {
  openapi?: {
    method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
    path: `/${string}`
    summary?: string
    description?: string
    tags?: string[]
    protect?: boolean
  }
} & Record<string, unknown>

const t = initTRPC
  .meta<TrpcRouteMeta>()
  .context<Context>()
  .create({
    transformer: superjson,
    errorFormatter({ shape, error }) {
      if (error.cause instanceof ZodError) {
        return {
          ...shape,
          data: {
            ...shape.data,
            zodError: error.cause.flatten(),
          },
        }
      }
      return shape
    },
  })

const loggerMiddleware = t.middleware(async ({ ctx, path, type, next }) => {
  const requestId = `req_${randomBytes(8).toString('hex')}`
  const requestLogger = ctx.logger.child({ requestId, path, type })

  requestLogger.info({ path, auth: ctx.metadata.auth, source: ctx.metadata.source ?? 'web', requestId }, `[tRPC] ${type} ${path}`)

  const result = await next({ ctx: { ...ctx, logger: requestLogger } })

  return result
})

export const router = t.router
export const middleware = t.middleware
export const procedure = t.procedure.use(loggerMiddleware)
export const mergeRouters = t.mergeRouters
export const createCallerFactory = t.createCallerFactory

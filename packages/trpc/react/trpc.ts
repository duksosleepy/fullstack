import { createTRPCReact } from '@trpc/react-query'
import { httpBatchLink, httpLink, loggerLink, splitLink } from '@trpc/client'
import type { AppRouter } from '../server/routers/_app.ts'
import superjson from 'superjson'

export const trpc = createTRPCReact<AppRouter>()

export function createTRPCClient() {
  return trpc.createClient({
    links: [
      loggerLink({
        enabled: (opts) =>
          process.env.NODE_ENV === 'development' ||
          (opts.direction === 'down' && opts.result instanceof Error),
      }),
      splitLink({
        condition: (op) => !!op.context.skipBatch,
        true: httpLink({
          url: '/api/trpc',
          transformer: superjson,
          fetch: (url, opts) => fetch(url, { ...opts, credentials: 'include' }),
        }),
        false: httpBatchLink({
          url: '/api/trpc',
          transformer: superjson,
          fetch: (url, opts) => fetch(url, { ...opts, credentials: 'include' }),
        }),
      }),
    ],
  })
}

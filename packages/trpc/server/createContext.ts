import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'
import { createContextInner } from './createContextInner.ts'
import { extractRequestMetadata, createApiRequestMetadata } from '@makersaigon/lib/types'
import { parseSessionCookie } from '@makersaigon/lib'
import { prisma } from '@makersaigon/prisma'

export function createContextFactory(cookieSecret: string) {
  const isProd = process.env.NODE_ENV === 'production'

  return async function createContext(opts: FetchCreateContextFnOptions) {
    const { req } = opts

    const token = parseSessionCookie(req.headers.get('cookie'), cookieSecret, isProd)

    let session = null
    let user = null

    if (token) {
      const found = await prisma.session.findUnique({
        where: { token },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              username: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
        },
      })

      if (found && found.expiresAt > new Date()) {
        session = found
        user = found.user
      }
    }

    const requestMetadata = extractRequestMetadata(req)

    const metadata = createApiRequestMetadata(requestMetadata, {
      auth: user ? 'session' : null,
      source: 'web',
    })

    const contextInner = await createContextInner({ token, session, user, metadata })

    // resHeaders is written to by mutation handlers (login/logout) and
    // flushed into the HTTP response via responseMeta
    const resHeaders = new Headers()

    return {
      ...contextInner,
      req,
      headers: req.headers,
      resHeaders,
      cookieSecret,
      isProd,
    }
  }
}

type CreateContextFn = ReturnType<typeof createContextFactory>
export type Context = Awaited<ReturnType<CreateContextFn>>

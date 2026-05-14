import { TRPCError } from '@trpc/server'
import { middleware } from '../trpc.ts'
import { createContextInner } from '../createContextInner.ts'
import type { ApiRequestMetadata } from '@makersaigon/lib/types'

export const isAuthed = middleware(async ({ ctx, next }) => {
  const { token, prisma } = ctx

  if (!token) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'No authentication token provided' })
  }

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  })

  if (!session || session.expiresAt < new Date()) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid or expired session' })
  }

  const enrichedMetadata: ApiRequestMetadata = {
    ...ctx.metadata,
    ipAddress: ctx.metadata.ipAddress || 'unknown',
    userAgent: ctx.metadata.userAgent || 'unknown',
    requestId: ctx.metadata.requestId || 'unknown',
    auth: 'session',
    source: ctx.metadata.source || 'web',
    auditUser: {
      id: session.user.id,
      email: session.user.email,
      name:
        session.user.firstName && session.user.lastName
          ? `${session.user.firstName} ${session.user.lastName}`
          : session.user.username,
    },
  }

  const enrichedContext = await createContextInner({
    session,
    user: session.user,
    token,
    logger: ctx.logger,
    metadata: enrichedMetadata,
  })

  enrichedContext.logger.info(
    { userId: session.user.id, email: session.user.email },
    'User authenticated via session',
  )

  return next({
    ctx: { ...ctx, ...enrichedContext, userId: session.user.id },
  })
})

export const isAdminMiddleware = middleware(async ({ ctx, next }) => {
  const { token, prisma } = ctx

  if (!token) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'No authentication token provided' })
  }

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  })

  if (!session || session.expiresAt < new Date()) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid or expired session' })
  }

  const metadata = session.user.metadata as { role?: string } | null
  if (metadata?.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' })
  }

  const enrichedMetadata: ApiRequestMetadata = {
    ...ctx.metadata,
    ipAddress: ctx.metadata.ipAddress || 'unknown',
    userAgent: ctx.metadata.userAgent || 'unknown',
    requestId: ctx.metadata.requestId || 'unknown',
    auth: 'session',
    source: ctx.metadata.source || 'web',
    auditUser: {
      id: session.user.id,
      email: session.user.email,
      name:
        session.user.firstName && session.user.lastName
          ? `${session.user.firstName} ${session.user.lastName}`
          : session.user.username,
    },
  }

  const enrichedContext = await createContextInner({
    session,
    user: session.user,
    token,
    logger: ctx.logger,
    metadata: enrichedMetadata,
  })

  enrichedContext.logger.info(
    { userId: session.user.id, email: session.user.email },
    'Admin authenticated via session',
  )

  return next({
    ctx: { ...ctx, ...enrichedContext, userId: session.user.id },
  })
})

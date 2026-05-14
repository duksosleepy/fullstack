import { TRPCError } from '@trpc/server'
import { verifyPassword } from '@makersaigon/lib/auth'
import { buildSessionCookie } from '@makersaigon/lib'
import type { Context } from '../../../createContext.ts'
import type { TLoginInput } from './auth.schema.ts'

interface LoginHandlerOptions {
  ctx: Context
  input: TLoginInput
}

export async function loginHandler({ ctx, input }: LoginHandlerOptions) {
  const { randomBytes } = await import('crypto')
  const { prisma, resHeaders, cookieSecret, isProd } = ctx

  const user = await prisma.user.findUnique({ where: { email: input.email } })

  if (!user || !user.passwordHash) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid credentials' })
  }

  const isValidPassword = await verifyPassword(input.password, user.passwordHash)
  if (!isValidPassword) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid credentials' })
  }

  const token = randomBytes(32).toString('hex')
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

  await prisma.session.create({
    data: { userId: user.id, token, expiresAt },
  })

  resHeaders.set('Set-Cookie', buildSessionCookie(token, cookieSecret, expiresAt, isProd))

  return {
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
    },
  }
}

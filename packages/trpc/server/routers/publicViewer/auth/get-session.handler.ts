import type { Context } from '../../../createContext.ts'

interface GetSessionHandlerOptions {
  ctx: Context
}

export async function getSessionHandler({ ctx }: GetSessionHandlerOptions) {
  const { token, prisma } = ctx

  if (!token) return null

  const session = await prisma.session.findUnique({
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

  if (!session || session.expiresAt < new Date()) return null

  return { user: session.user, expiresAt: session.expiresAt }
}

import { router } from '../../../trpc.ts'
import authedProcedure from '../../../procedures/authedProcedure.ts'
import { ZGetUserByIdInput, ZUpdateUserInput } from './users.schema.ts'

export const usersRouter = router({
  getUserById: authedProcedure
    .input(ZGetUserByIdInput)
    .query(async ({ ctx, input }) => {
      const { getUserByIdHandler } = await import('./getUserById.handler')
      return getUserByIdHandler({ ctx, input })
    }),

  me: authedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.user.findUnique({
      where: { id: ctx.userId },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        avatarUrl: true,
        createdAt: true,
      },
    })
  }),

  update: authedProcedure
    .input(ZUpdateUserInput)
    .mutation(async ({ ctx, input }) => {
      const { updateUserHandler } = await import('./update-user.handler')
      return updateUserHandler({ ctx, input })
    }),

  projects: authedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.project.findMany({
      where: {
        OR: [
          { ownerId: ctx.userId },
          { members: { some: { userId: ctx.userId } } },
        ],
      },
      include: {
        owner: { select: { id: true, username: true, avatarUrl: true } },
        members: {
          include: { user: { select: { id: true, username: true, avatarUrl: true } } },
        },
        _count: { select: { members: true } },
      },
      orderBy: { updatedAt: 'desc' },
    })
  }),

  stats: authedProcedure.query(async ({ ctx }) => {
    const { getStatsHandler } = await import('./get-stats.handler')
    return getStatsHandler({ ctx })
  }),
})

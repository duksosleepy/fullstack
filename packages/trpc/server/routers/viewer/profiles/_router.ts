import { router } from '../../../trpc.ts'
import authedProcedure from '../../../procedures/authedProcedure.ts'
import { ZGetProfileByIdInput, ZUpdateProfileInput, profileUserSelect } from './profiles.schema.ts'

export const profilesRouter = router({
  get: authedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.profile.findUnique({
      where: { userId: ctx.userId },
      include: { user: { select: profileUserSelect } },
    })
  }),

  getById: authedProcedure
    .input(ZGetProfileByIdInput)
    .query(async ({ ctx, input }) => {
      return ctx.prisma.profile.findUnique({
        where: { userId: input.userId },
        include: { user: { select: profileUserSelect } },
      })
    }),

  update: authedProcedure
    .input(ZUpdateProfileInput)
    .mutation(async ({ ctx, input }) => {
      const { updateProfileHandler } = await import('./update-profile.handler')
      return updateProfileHandler({ ctx, input })
    }),
})

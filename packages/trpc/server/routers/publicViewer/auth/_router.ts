import { router } from '../../../trpc.ts'
import authedProcedure from '../../../procedures/authedProcedure.ts'
import publicProcedure from '../../../procedures/publicProcedure.ts'
import { ZLoginInput, ZRegisterInput } from './auth.schema.ts'
import { clearSessionCookie } from '@makersaigon/lib'

export const authRouter = router({
  register: publicProcedure
    .input(ZRegisterInput)
    .mutation(async ({ ctx, input }) => {
      const { registerHandler } = await import('./register.handler')
      return registerHandler({ ctx, input })
    }),

  login: publicProcedure
    .input(ZLoginInput)
    .mutation(async ({ ctx, input }) => {
      const { loginHandler } = await import('./login.handler')
      return loginHandler({ ctx, input })
    }),

  logout: authedProcedure.mutation(async ({ ctx }) => {
    await ctx.prisma.session.delete({ where: { id: ctx.session!.id } })
    ctx.resHeaders.set('Set-Cookie', clearSessionCookie(ctx.isProd))
    return { success: true }
  }),

  getSession: publicProcedure.query(async ({ ctx }) => {
    const { getSessionHandler } = await import('./get-session.handler')
    return getSessionHandler({ ctx })
  }),

  me: publicProcedure.query(({ ctx }) => ctx.user ?? null),
})

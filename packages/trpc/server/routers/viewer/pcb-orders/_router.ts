import { TRPCError } from '@trpc/server'
import { router } from '../../../trpc.ts'
import authedProcedure from '../../../procedures/authedProcedure.ts'
import {
  ZCreatePcbOrderInput,
  ZDeletePcbOrderInput,
  ZGetPcbOrderInput,
  ZUpdatePcbOrderInput,
  pcbOrderUserSelect,
} from './pcb-orders.schema.ts'

export const pcbOrdersRouter = router({
  list: authedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.pcbOrder.findMany({
      where: { userId: ctx.userId },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: pcbOrderUserSelect } },
    })
  }),

  get: authedProcedure
    .input(ZGetPcbOrderInput)
    .query(async ({ ctx, input }) => {
      const order = await ctx.prisma.pcbOrder.findUnique({
        where: { id: input.id },
        include: { user: { select: pcbOrderUserSelect } },
      })
      if (!order) throw new TRPCError({ code: 'NOT_FOUND', message: 'PCB order not found' })
      return order
    }),

  create: authedProcedure
    .input(ZCreatePcbOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { createPcbOrderHandler } = await import('./create-pcb-order.handler')
      return createPcbOrderHandler({ ctx, input })
    }),

  update: authedProcedure
    .input(ZUpdatePcbOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { updatePcbOrderHandler } = await import('./update-pcb-order.handler')
      return updatePcbOrderHandler({ ctx, input })
    }),

  delete: authedProcedure
    .input(ZDeletePcbOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { deletePcbOrderHandler } = await import('./delete-pcb-order.handler')
      return deletePcbOrderHandler({ ctx, input })
    }),
})

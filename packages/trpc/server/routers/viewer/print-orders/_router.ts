import { TRPCError } from '@trpc/server'
import { router } from '../../../trpc.ts'
import authedProcedure from '../../../procedures/authedProcedure.ts'
import {
  ZCreatePrintOrderInput,
  ZDeletePrintOrderInput,
  ZGetPrintOrderInput,
  ZListPrintOrdersInput,
  ZUpdatePrintOrderInput,
  printOrderUserSelect,
} from './print-orders.schema.ts'

export const printOrdersRouter = router({
  list: authedProcedure
    .input(ZListPrintOrdersInput)
    .query(async ({ ctx, input }) => {
      const { findPrintOrdersHandler } = await import('./find-print-orders.handler')
      return findPrintOrdersHandler({ ctx, input })
    }),

  get: authedProcedure
    .input(ZGetPrintOrderInput)
    .query(async ({ ctx, input }) => {
      const order = await ctx.prisma.printOrder.findUnique({
        where: { id: input.id },
        include: { user: { select: printOrderUserSelect } },
      })
      if (!order) throw new TRPCError({ code: 'NOT_FOUND', message: 'Print order not found' })
      return order
    }),

  create: authedProcedure
    .input(ZCreatePrintOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { createPrintOrderHandler } = await import('./create-print-order.handler')
      return createPrintOrderHandler({ ctx, input })
    }),

  update: authedProcedure
    .input(ZUpdatePrintOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { updatePrintOrderHandler } = await import('./update-print-order.handler')
      return updatePrintOrderHandler({ ctx, input })
    }),

  delete: authedProcedure
    .input(ZDeletePrintOrderInput)
    .mutation(async ({ ctx, input }) => {
      const { deletePrintOrderHandler } = await import('./delete-print-order.handler')
      return deletePrintOrderHandler({ ctx, input })
    }),
})

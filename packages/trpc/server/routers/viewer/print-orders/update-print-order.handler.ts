import { TRPCError } from '@trpc/server'
import type { ContextInner } from '../../../createContextInner.ts'
import { printOrderUserSelect, type TUpdatePrintOrderInput } from './print-orders.schema.ts'

interface UpdatePrintOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TUpdatePrintOrderInput
}

export async function updatePrintOrderHandler({ ctx, input }: UpdatePrintOrderHandlerOptions) {
  const { id, ...updates } = input

  const existing = await ctx.prisma.printOrder.findUnique({ where: { id } })

  if (!existing) {
    throw new TRPCError({ code: 'NOT_FOUND', message: 'Print order not found' })
  }
  if (existing.status !== 'pending') {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Can only update pending orders' })
  }

  return ctx.prisma.printOrder.update({
    where: { id },
    data: updates,
    include: { user: { select: printOrderUserSelect } },
  })
}

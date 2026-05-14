import { TRPCError } from '@trpc/server'
import type { ContextInner } from '../../../createContextInner.ts'
import { pcbOrderUserSelect, type TUpdatePcbOrderInput } from './pcb-orders.schema.ts'

interface UpdatePcbOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TUpdatePcbOrderInput
}

export async function updatePcbOrderHandler({ ctx, input }: UpdatePcbOrderHandlerOptions) {
  const { id, ...updates } = input

  const existing = await ctx.prisma.pcbOrder.findUnique({ where: { id } })

  if (!existing) {
    throw new TRPCError({ code: 'NOT_FOUND', message: 'PCB order not found' })
  }
  if (existing.status !== 'pending') {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Can only update pending orders' })
  }

  return ctx.prisma.pcbOrder.update({
    where: { id },
    data: updates,
    include: { user: { select: pcbOrderUserSelect } },
  })
}

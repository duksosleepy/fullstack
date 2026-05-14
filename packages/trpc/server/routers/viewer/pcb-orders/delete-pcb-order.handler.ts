import { TRPCError } from '@trpc/server'
import type { ContextInner } from '../../../createContextInner.ts'
import type { TDeletePcbOrderInput } from './pcb-orders.schema.ts'

interface DeletePcbOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TDeletePcbOrderInput
}

export async function deletePcbOrderHandler({ ctx, input }: DeletePcbOrderHandlerOptions) {
  const existing = await ctx.prisma.pcbOrder.findUnique({ where: { id: input.id } })

  if (!existing) {
    throw new TRPCError({ code: 'NOT_FOUND', message: 'PCB order not found' })
  }
  if (existing.status !== 'pending') {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Can only delete pending orders' })
  }

  await ctx.prisma.pcbOrder.delete({ where: { id: input.id } })

  return { success: true }
}

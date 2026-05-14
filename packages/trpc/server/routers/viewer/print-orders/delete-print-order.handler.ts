import { TRPCError } from '@trpc/server'
import type { ContextInner } from '../../../createContextInner.ts'
import type { TDeletePrintOrderInput } from './print-orders.schema.ts'

interface DeletePrintOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TDeletePrintOrderInput
}

export async function deletePrintOrderHandler({ ctx, input }: DeletePrintOrderHandlerOptions) {
  const existing = await ctx.prisma.printOrder.findUnique({ where: { id: input.id } })

  if (!existing) {
    throw new TRPCError({ code: 'NOT_FOUND', message: 'Print order not found' })
  }
  if (existing.status !== 'pending') {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Can only delete pending orders' })
  }

  await ctx.prisma.printOrder.delete({ where: { id: input.id } })

  return { success: true }
}

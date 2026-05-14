import type { ContextInner } from '../../../createContextInner.ts'
import { pcbOrderUserSelect, type TCreatePcbOrderInput } from './pcb-orders.schema.ts'

interface CreatePcbOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TCreatePcbOrderInput
}

export async function createPcbOrderHandler({ ctx, input }: CreatePcbOrderHandlerOptions) {
  return ctx.prisma.pcbOrder.create({
    data: { userId: ctx.userId, ...input },
    include: { user: { select: pcbOrderUserSelect } },
  })
}

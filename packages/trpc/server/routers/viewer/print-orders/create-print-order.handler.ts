import type { ContextInner } from '../../../createContextInner.ts'
import { printOrderUserSelect, type TCreatePrintOrderInput } from './print-orders.schema.ts'

interface CreatePrintOrderHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TCreatePrintOrderInput
}

export async function createPrintOrderHandler({ ctx, input }: CreatePrintOrderHandlerOptions) {
  return ctx.prisma.printOrder.create({
    data: { userId: ctx.userId, ...input },
    include: { user: { select: printOrderUserSelect } },
  })
}

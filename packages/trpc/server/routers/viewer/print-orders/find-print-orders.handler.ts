import type { ContextInner } from '../../../createContextInner.ts'
import { findPrintOrders } from '@makersaigon/lib/server-only'
import type { TListPrintOrdersInput } from './print-orders.schema.ts'

interface FindPrintOrdersHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TListPrintOrdersInput
}

export async function findPrintOrdersHandler({ ctx, input }: FindPrintOrdersHandlerOptions) {
  return findPrintOrders({
    userId: ctx.userId,
    prisma: ctx.prisma,
    kyselyPrisma: ctx.kyselyPrisma,
    page: input.page,
    perPage: input.perPage,
    status: input.status,
    orderBy: { column: 'createdAt', direction: input.orderByDirection },
  })
}

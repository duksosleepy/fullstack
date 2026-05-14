import type { ContextInner } from '../../../createContextInner.ts'
import type { TUpdateUserInput } from './users.schema.ts'

interface UpdateUserHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TUpdateUserInput
}

export async function updateUserHandler({ ctx, input }: UpdateUserHandlerOptions) {
  return ctx.prisma.user.update({
    where: { id: ctx.userId },
    data: input,
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      avatarUrl: true,
    },
  })
}

import type { ContextInner } from '../../../createContextInner.ts'
import { profileUserSelect, type TUpdateProfileInput } from './profiles.schema.ts'

interface UpdateProfileHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TUpdateProfileInput
}

export async function updateProfileHandler({ ctx, input }: UpdateProfileHandlerOptions) {
  return ctx.prisma.profile.upsert({
    where: { userId: ctx.userId },
    create: { userId: ctx.userId, ...input },
    update: input,
    include: { user: { select: profileUserSelect } },
  })
}

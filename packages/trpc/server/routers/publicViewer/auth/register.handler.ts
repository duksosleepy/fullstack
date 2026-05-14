import { TRPCError } from '@trpc/server'
import type { Context } from '../../../createContext.ts'
import type { TRegisterInput } from './auth.schema.ts'

interface RegisterHandlerOptions {
  ctx: Context
  input: TRegisterInput
}

export async function registerHandler({ ctx, input }: RegisterHandlerOptions) {
  const bcrypt = await import('bcryptjs')
  const { prisma } = ctx

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email: input.email }, { username: input.username }] },
  })

  if (existingUser) {
    throw new TRPCError({
      code: 'CONFLICT',
      message: 'User with this email or username already exists',
    })
  }

  const passwordHash = await bcrypt.hash(input.password, 10)

  const user = await prisma.user.create({
    data: {
      email: input.email,
      username: input.username,
      passwordHash,
      firstName: input.firstName,
      lastName: input.lastName,
    },
    select: { id: true, email: true, username: true, firstName: true, lastName: true },
  })

  return { user }
}

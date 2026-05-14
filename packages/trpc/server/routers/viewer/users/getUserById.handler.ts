import { UserService } from '@makersaigon/features/users/services/UserService'
import { UserRepository } from '@makersaigon/features/users/repositories/UserRepository'
import type { ContextInner } from '../../../createContextInner.ts'
import type { TGetUserByIdInput } from './users.schema.ts'

interface GetUserByIdHandlerOptions {
  ctx: ContextInner & { userId: string }
  input: TGetUserByIdInput
}

export const getUserByIdHandler = async ({ ctx, input }: GetUserByIdHandlerOptions) => {
  const userRepository = new UserRepository(ctx.prisma)
  const userService = new UserService(userRepository)
  return userService.getUser(input.userId)
}

/**
 * Get user by ID with comprehensive details
 * Following Documenso's service layer pattern
 */

import type { PrismaClient } from '@makersaigon/prisma'
import { TRPCError } from '@trpc/server'

export interface GetUserByIdOptions {
  userId: string
  prisma: PrismaClient
  includeProfile?: boolean
  includeOAuthAccounts?: boolean
}

/**
 * Get a user by their ID
 * Throws UNAUTHORIZED if user not found
 *
 * @example
 * const user = await getUserById({
 *   userId: 'usr_123',
 *   prisma: ctx.prisma,
 *   includeProfile: true
 * })
 */
export async function getUserById(options: GetUserByIdOptions) {
  const { userId, prisma, includeProfile = false, includeOAuthAccounts = false } = options

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: includeProfile,
      oauthAccounts: includeOAuthAccounts,
    },
  })

  if (!user) {
    throw new TRPCError({
      code: 'NOT_FOUND',
      message: 'User not found',
    })
  }

  return user
}

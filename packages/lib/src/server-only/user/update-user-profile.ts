/**
 * Update user profile
 * Following Documenso's service layer pattern
 */

import type { PrismaClient } from '@makersaigon/prisma'
import type { UserMetadata } from '@makersaigon/prisma/types'
import { TRPCError } from '@trpc/server'

export interface UpdateUserProfileOptions {
  userId: string
  prisma: PrismaClient
  data: {
    firstName?: string
    lastName?: string
    avatarUrl?: string
    metadata?: Partial<UserMetadata>
  }
}

/**
 * Update user profile information
 *
 * @example
 * const updatedUser = await updateUserProfile({
 *   userId: 'usr_123',
 *   prisma: ctx.prisma,
 *   data: {
 *     firstName: 'John',
 *     lastName: 'Doe',
 *     metadata: {
 *       preferences: {
 *         theme: 'dark'
 *       }
 *     }
 *   }
 * })
 */
export async function updateUserProfile(options: UpdateUserProfileOptions) {
  const { userId, prisma, data } = options

  // Verify user exists
  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!existingUser) {
    throw new TRPCError({
      code: 'NOT_FOUND',
      message: 'User not found',
    })
  }

  // Merge metadata if provided
  const metadata = data.metadata
    ? {
        ...(existingUser.metadata as UserMetadata || {}),
        ...data.metadata,
      }
    : undefined

  // Update user
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      avatarUrl: data.avatarUrl,
      metadata: metadata as any,
    },
  })

  return updatedUser
}

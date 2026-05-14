import type { PrismaClient } from '@makersaigon/prisma'
import { ErrorWithCode } from '@makersaigon/lib/errors'
import type { User } from './UsersRepository'

/**
 * Session data types
 */
export interface CreateSessionData {
  userId: string
  token: string
  expiresAt: Date
  ipAddress?: string
  userAgent?: string
}

export type Session = {
  id: string
  userId: string
  token: string
  expiresAt: Date
  ipAddress: string | null
  userAgent: string | null
  createdAt: Date
  updatedAt: Date
}

export type SessionWithUser = Session & {
  user: User
}

/**
 * Sessions repository interface
 */
export interface ISessionsRepository {
  findByToken(token: string): Promise<SessionWithUser | null>
  create(data: CreateSessionData): Promise<Session>
  delete(id: string): Promise<void>
  deleteByUserId(userId: string): Promise<void>
  deleteExpired(): Promise<number>
}

/**
 * Sessions repository implementation
 * Following Cal.com pattern
 */
export class SessionsRepository implements ISessionsRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findByToken(token: string): Promise<SessionWithUser | null> {
    return await this.prisma.session.findUnique({
      where: { token },
      select: {
        id: true,
        userId: true,
        token: true,
        expiresAt: true,
        ipAddress: true,
        userAgent: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            email: true,
            username: true,
            emailVerified: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            metadata: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    })
  }

  async create(data: CreateSessionData): Promise<Session> {
    return await this.prisma.session.create({
      data,
      select: {
        id: true,
        userId: true,
        token: true,
        expiresAt: true,
        ipAddress: true,
        userAgent: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  async delete(id: string): Promise<void> {
    await this.prisma.session.delete({
      where: { id },
    })
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.prisma.session.deleteMany({
      where: { userId },
    })
  }

  async deleteExpired(): Promise<number> {
    const result = await this.prisma.session.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    })

    return result.count
  }
}

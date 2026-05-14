import type { PrismaClient } from '@makersaigon/prisma'
import { ErrorWithCode } from '@makersaigon/lib/errors'

/**
 * User data types for repository operations
 */
export interface CreateUserData {
  email: string
  username: string
  passwordHash: string
  firstName?: string
  lastName?: string
}

export interface UpdateUserData {
  firstName?: string
  lastName?: string
  avatarUrl?: string
  metadata?: Record<string, any>
}

/**
 * User repository interface
 * Defines all database operations for users
 * Following Cal.com's repository pattern
 */
export interface IUsersRepository {
  findById(id: string): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  findByUsername(username: string): Promise<User | null>
  create(data: CreateUserData): Promise<User>
  update(id: string, data: UpdateUserData): Promise<User>
  delete(id: string): Promise<void>
  updateLastActiveAt(id: string): Promise<void>
}

/**
 * Simplified User type for repository
 * Select only what we need to avoid exposing full Prisma types
 */
export type User = {
  id: string
  email: string
  username: string
  emailVerified: boolean
  firstName: string | null
  lastName: string | null
  avatarUrl: string | null
  metadata: any
  createdAt: Date
  updatedAt: Date
}

/**
 * Users repository implementation using Prisma
 * Encapsulates all database access for users
 * Following Cal.com pattern
 */
export class UsersRepository implements IUsersRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { id },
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
    })
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { email },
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
    })
  }

  async findByUsername(username: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { username },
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
    })
  }

  async create(data: CreateUserData): Promise<User> {
    return await this.prisma.user.create({
      data,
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
    })
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    const user = await this.prisma.user.update({
      where: { id },
      data,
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
    })

    if (!user) {
      throw ErrorWithCode.Factory.NotFound('User')
    }

    return user
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    })
  }

  async updateLastActiveAt(id: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: {
        updatedAt: new Date(),
      },
    })
  }
}

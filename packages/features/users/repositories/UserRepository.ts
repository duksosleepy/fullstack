import logger from "@makersaigon/lib/logger";
import { prisma, type PrismaClient, type Prisma } from "@makersaigon/prisma";
import type { User } from "@makersaigon/prisma";
import { ErrorWithCode } from "@makersaigon/lib/errors";
import { ErrorCode } from "@makersaigon/lib/errorCodes";

const log = logger.child({ module: "features/users/repositories/UserRepository" });

// Define selectable fields following Cal.com's pattern
const userSelect = {
  id: true,
  email: true,
  username: true,
  firstName: true,
  lastName: true,
  avatarUrl: true,
  emailVerified: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

type UserSelectableKeys = keyof typeof userSelect;
type UserPartialSelect = Partial<Record<UserSelectableKeys, boolean>>;
type UserDTO = Pick<User, UserSelectableKeys>;

/**
 * UserRepository - Data access layer for User entity
 * Following Cal.com's repository pattern
 */
export class UserRepository {
  constructor(private readonly prismaClient: PrismaClient = prisma) {}

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<UserDTO | null> {
    try {
      const user = await this.prismaClient.user.findUnique({
        where: { id },
        select: userSelect,
      });
      return user;
    } catch (error) {
      log.error({ id, error }, "Error finding user by ID");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find user");
    }
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<UserDTO | null> {
    try {
      const user = await this.prismaClient.user.findUnique({
        where: { email },
        select: userSelect,
      });
      return user;
    } catch (error) {
      log.error({ email, error }, "Error finding user by email");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find user");
    }
  }

  /**
   * Find user by username
   */
  async findByUsername(username: string): Promise<UserDTO | null> {
    try {
      const user = await this.prismaClient.user.findUnique({
        where: { username },
        select: userSelect,
      });
      return user;
    } catch (error) {
      log.error({ username, error }, "Error finding user by username");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find user");
    }
  }

  /**
   * Find user with custom select - allows flexible field selection
   * Following Cal.com's pattern for type-safe partial selects
   */
  async findByIdWithSelect<TSelect extends Prisma.UserSelect>(
    id: string,
    select: TSelect
  ): Promise<Prisma.UserGetPayload<{ select: TSelect }> | null> {
    try {
      const user = await this.prismaClient.user.findUnique({
        where: { id },
        select,
      });
      return user;
    } catch (error) {
      log.error({ id, error }, "Error finding user with select");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find user");
    }
  }

  /**
   * Find user including OAuth accounts
   */
  async findByIdIncludeOAuthAccounts(id: string) {
    try {
      const user = await this.prismaClient.user.findUnique({
        where: { id },
        select: {
          ...userSelect,
          oauthAccounts: {
            select: {
              id: true,
              provider: true,
              providerUserId: true,
              providerEmail: true,
              createdAt: true,
            },
          },
        },
      });
      return user;
    } catch (error) {
      log.error({ id, error }, "Error finding user with OAuth accounts");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find user");
    }
  }

  /**
   * Create a new user
   */
  async create(data: Prisma.UserCreateInput): Promise<UserDTO> {
    try {
      const user = await this.prismaClient.user.create({
        data,
        select: userSelect,
      });
      log.info({ userId: user.id }, "User created successfully");
      return user;
    } catch (error) {
      log.error({ data, error }, "Error creating user");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to create user");
    }
  }

  /**
   * Update user
   */
  async update(id: string, data: Prisma.UserUpdateInput): Promise<UserDTO> {
    try {
      const user = await this.prismaClient.user.update({
        where: { id },
        data,
        select: userSelect,
      });
      log.info({ userId: id }, "User updated successfully");
      return user;
    } catch (error) {
      log.error({ id, data, error }, "Error updating user");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to update user");
    }
  }

  /**
   * Delete user
   */
  async delete(id: string): Promise<void> {
    try {
      await this.prismaClient.user.delete({
        where: { id },
      });
      log.info({ userId: id }, "User deleted successfully");
    } catch (error) {
      log.error({ id, error }, "Error deleting user");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to delete user");
    }
  }

  /**
   * Check if user exists
   */
  async exists(id: string): Promise<boolean> {
    try {
      const count = await this.prismaClient.user.count({
        where: { id },
      });
      return count > 0;
    } catch (error) {
      log.error({ id, error }, "Error checking user existence");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to check user existence");
    }
  }

  /**
   * Find users by IDs
   */
  async findByIds(ids: string[]): Promise<UserDTO[]> {
    try {
      const users = await this.prismaClient.user.findMany({
        where: {
          id: { in: ids },
        },
        select: userSelect,
      });
      return users;
    } catch (error) {
      log.error({ ids, error }, "Error finding users by IDs");
      throw new ErrorWithCode(ErrorCode.InternalServerError, "Failed to find users");
    }
  }
}

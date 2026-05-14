import { ErrorWithCode } from "@makersaigon/lib/errors";
import { ErrorCode } from "@makersaigon/lib/errorCodes";
import { UserRepository } from "../repositories/UserRepository";
import { hashPassword, verifyPassword } from "@makersaigon/lib/auth";
import logger from "@makersaigon/lib/logger";
import {
  UserDto,
  UserDtoSchema,
  UserWithOAuthAccountsDto,
  UserWithOAuthAccountsDtoSchema,
  CreateUserDto,
  CreateUserDtoSchema,
  UpdateUserDto,
  UpdateUserDtoSchema,
} from "@makersaigon/lib/dto";

const log = logger.child({ module: "features/users/services/UserService" });

export interface VerifyPasswordInput {
  email: string;
  password: string;
}

/**
 * UserService - Business logic layer for User operations
 * Following Cal.com's service pattern with DTOs
 *
 * Key principles:
 * - Never return raw database types
 * - Always transform to DTOs using Zod schemas
 * - Use lib utilities (hashPassword, verifyPassword)
 * - Validate all inputs with Zod
 */
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Create a new user with password hashing
   * Returns UserDto (no sensitive fields)
   */
  async createUser(input: CreateUserDto): Promise<UserDto> {
    // Validate input
    const validatedInput = CreateUserDtoSchema.parse(input);

    log.info({ email: validatedInput.email, username: validatedInput.username }, "Creating user");

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(validatedInput.email);
    if (existingUser) {
      throw ErrorWithCode.Factory.BadRequest("User with this email already exists");
    }

    const existingUsername = await this.userRepository.findByUsername(validatedInput.username);
    if (existingUsername) {
      throw ErrorWithCode.Factory.BadRequest("Username is already taken");
    }

    // Hash password using lib utility (bcrypt 12 rounds)
    const passwordHash = await hashPassword(validatedInput.password);

    // Create user
    const dbUser = await this.userRepository.create({
      email: validatedInput.email,
      username: validatedInput.username,
      passwordHash,
      firstName: validatedInput.firstName,
      lastName: validatedInput.lastName,
      emailVerified: false,
    });

    log.info({ userId: dbUser.id }, "User created successfully");

    // Transform to DTO - strips passwordHash and other sensitive fields
    return UserDtoSchema.parse(dbUser);
  }

  /**
   * Verify user password
   * Returns UserDto on success
   */
  async verifyPassword(input: VerifyPasswordInput): Promise<UserDto> {
    log.info({ email: input.email }, "Verifying password");

    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    // Get user with password hash (sensitive field)
    const userWithPassword = await this.userRepository.findByIdWithSelect(user.id, {
      id: true,
      passwordHash: true,
    });

    if (!userWithPassword?.passwordHash) {
      throw ErrorWithCode.Factory.UserMissingPassword("User has no password");
    }

    // Verify using lib utility (bcrypt compare)
    const isValid = await verifyPassword(input.password, userWithPassword.passwordHash);
    if (!isValid) {
      throw ErrorWithCode.Factory.IncorrectPassword("Invalid password");
    }

    log.info({ userId: user.id }, "Password verified successfully");

    // Return sanitized user DTO (no passwordHash)
    return UserDtoSchema.parse(user);
  }

  /**
   * Get user by ID
   * Returns UserDto (safe for API responses)
   */
  async getUser(userId: string): Promise<UserDto> {
    log.info({ userId }, "Getting user");

    const dbUser = await this.userRepository.findById(userId);
    if (!dbUser) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    // Transform to DTO - ensures consistent response format
    return UserDtoSchema.parse(dbUser);
  }

  /**
   * Get user by email
   * Returns UserDto (safe for API responses)
   */
  async getUserByEmail(email: string): Promise<UserDto> {
    log.info({ email }, "Getting user by email");

    const dbUser = await this.userRepository.findByEmail(email);
    if (!dbUser) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    // Transform to DTO
    return UserDtoSchema.parse(dbUser);
  }

  /**
   * Update user profile
   * Returns updated UserDto
   */
  async updateUser(userId: string, input: UpdateUserDto): Promise<UserDto> {
    // Validate input
    const validatedInput = UpdateUserDtoSchema.parse(input);

    log.info({ userId }, "Updating user");

    // Check if user exists
    const exists = await this.userRepository.exists(userId);
    if (!exists) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    const dbUser = await this.userRepository.update(userId, validatedInput);
    log.info({ userId }, "User updated successfully");

    // Transform to DTO
    return UserDtoSchema.parse(dbUser);
  }

  /**
   * Delete user
   * No return value (void)
   */
  async deleteUser(userId: string): Promise<void> {
    log.info({ userId }, "Deleting user");

    const exists = await this.userRepository.exists(userId);
    if (!exists) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    await this.userRepository.delete(userId);
    log.info({ userId }, "User deleted successfully");
  }

  /**
   * Get user with OAuth accounts
   * Returns UserWithOAuthAccountsDto
   */
  async getUserWithOAuthAccounts(userId: string): Promise<UserWithOAuthAccountsDto> {
    log.info({ userId }, "Getting user with OAuth accounts");

    const dbUser = await this.userRepository.findByIdIncludeOAuthAccounts(userId);
    if (!dbUser) {
      throw ErrorWithCode.Factory.UserNotFound("User not found");
    }

    // Transform to DTO - includes OAuth accounts but no sensitive fields
    return UserWithOAuthAccountsDtoSchema.parse({
      id: dbUser.id,
      email: dbUser.email,
      username: dbUser.username,
      firstName: dbUser.firstName,
      lastName: dbUser.lastName,
      avatarUrl: dbUser.avatarUrl,
      emailVerified: dbUser.emailVerified,
      createdAt: dbUser.createdAt,
      updatedAt: dbUser.updatedAt,
      oauthAccounts: dbUser.oauthAccounts.map((account) => ({
        id: account.id,
        provider: account.provider,
        providerAccountId: account.providerUserId,
        createdAt: account.createdAt,
      })),
    });
  }
}

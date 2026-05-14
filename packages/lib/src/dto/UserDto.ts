import type { ZodObject, ZodTypeAny, ZodArray } from "zod";
import { z } from "zod";

/**
 * Base User DTO - minimal user information
 */
export const UserDtoSchema: ZodObject<{
  id: ZodTypeAny;
  email: ZodTypeAny;
  username: ZodTypeAny;
  firstName: ZodTypeAny;
  lastName: ZodTypeAny;
  avatarUrl: ZodTypeAny;
  emailVerified: ZodTypeAny;
  createdAt: ZodTypeAny;
  updatedAt: ZodTypeAny;
}> = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  emailVerified: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type UserDto = z.infer<typeof UserDtoSchema>;

export const UserDtoArraySchema: ZodArray<typeof UserDtoSchema> = z.array(UserDtoSchema);

/**
 * User with OAuth accounts
 */
export const UserWithOAuthAccountsDtoSchema = UserDtoSchema.extend({
  oauthAccounts: z.array(
    z.object({
      id: z.string(),
      provider: z.string(),
      providerAccountId: z.string(),
      createdAt: z.coerce.date(),
    })
  ),
});

export type UserWithOAuthAccountsDto = z.infer<typeof UserWithOAuthAccountsDtoSchema>;

/**
 * User profile DTO - public user information
 */
export const UserProfileDtoSchema = z.object({
  id: z.string(),
  username: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  bio: z.string().nullable(),
  createdAt: z.coerce.date(),
});

export type UserProfileDto = z.infer<typeof UserProfileDtoSchema>;

/**
 * Create user input DTO
 */
export const CreateUserDtoSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  password: z.string().min(7),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
});

export type CreateUserDto = z.infer<typeof CreateUserDtoSchema>;

/**
 * Update user input DTO
 */
export const UpdateUserDtoSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  avatarUrl: z.string().url().optional(),
  bio: z.string().optional(),
});

export type UpdateUserDto = z.infer<typeof UpdateUserDtoSchema>;

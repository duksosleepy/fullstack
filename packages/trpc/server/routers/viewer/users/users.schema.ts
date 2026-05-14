import { z } from 'zod'

export const ZGetUserByIdInput = z.object({
  userId: z.string().cuid(),
})

export const ZUpdateUserInput = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  avatarUrl: z.string().url().optional(),
})

export type TGetUserByIdInput = z.infer<typeof ZGetUserByIdInput>
export type TUpdateUserInput = z.infer<typeof ZUpdateUserInput>

import { z } from 'zod'

export const ZRegisterInput = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  password: z.string().min(8),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
})

export const ZLoginInput = z.object({
  email: z.string().email(),
  password: z.string(),
})

export type TRegisterInput = z.infer<typeof ZRegisterInput>
export type TLoginInput = z.infer<typeof ZLoginInput>

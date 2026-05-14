import { z } from 'zod'

export const ZGetProfileByIdInput = z.object({
  userId: z.string(),
})

export const ZUpdateProfileInput = z.object({
  fullName: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  addressLine1: z.string().optional().nullable(),
  addressLine2: z.string().optional().nullable(),
  ward: z.string().optional().nullable(),
  district: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  province: z.string().optional().nullable(),
  postalCode: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  companyName: z.string().optional().nullable(),
  taxCode: z.string().optional().nullable(),
})

export type TGetProfileByIdInput = z.infer<typeof ZGetProfileByIdInput>
export type TUpdateProfileInput = z.infer<typeof ZUpdateProfileInput>

const profileUserSelect = {
  id: true,
  email: true,
  username: true,
  firstName: true,
  lastName: true,
  avatarUrl: true,
} as const

export { profileUserSelect }

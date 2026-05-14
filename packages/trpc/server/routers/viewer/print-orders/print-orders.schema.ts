import { z } from 'zod'

export const ZListPrintOrdersInput = z.object({
  page: z.number().int().positive().default(1),
  perPage: z.number().int().positive().max(100).default(10),
  status: z.string().optional(),
  orderByDirection: z.enum(['asc', 'desc']).default('desc'),
})

export const ZGetPrintOrderInput = z.object({ id: z.string() })

export const ZCreatePrintOrderInput = z.object({
  fileName: z.string(),
  filePath: z.string(),
  fileSize: z.bigint().optional(),
  material: z.string().default('PLA'),
  color: z.string().default('Trắng'),
  infill: z.number().int().min(0).max(100).default(20),
  quality: z.string().default('standard'),
  quantity: z.number().int().positive().default(1),
  dimensionsX: z.number().optional().nullable(),
  dimensionsY: z.number().optional().nullable(),
  dimensionsZ: z.number().optional().nullable(),
  estimatedPrice: z.number().optional().nullable(),
  notes: z.string().optional().nullable(),
})

export const ZUpdatePrintOrderInput = z.object({
  id: z.string(),
  material: z.string().optional(),
  color: z.string().optional(),
  infill: z.number().int().min(0).max(100).optional(),
  quality: z.string().optional(),
  quantity: z.number().int().positive().optional(),
  notes: z.string().optional().nullable(),
})

export const ZDeletePrintOrderInput = z.object({ id: z.string() })

export type TListPrintOrdersInput = z.infer<typeof ZListPrintOrdersInput>
export type TGetPrintOrderInput = z.infer<typeof ZGetPrintOrderInput>
export type TCreatePrintOrderInput = z.infer<typeof ZCreatePrintOrderInput>
export type TUpdatePrintOrderInput = z.infer<typeof ZUpdatePrintOrderInput>
export type TDeletePrintOrderInput = z.infer<typeof ZDeletePrintOrderInput>

export const printOrderUserSelect = {
  id: true,
  username: true,
  email: true,
} as const

import { z } from 'zod'

export const ZGetPcbOrderInput = z.object({ id: z.string() })

export const ZCreatePcbOrderInput = z.object({
  fileName: z.string(),
  filePath: z.string(),
  fileSize: z.bigint().optional(),
  boardWidth: z.number().optional().nullable(),
  boardHeight: z.number().optional().nullable(),
  layers: z.number().int().positive().default(2),
  quantity: z.number().int().positive().default(5),
  thickness: z.number().positive().default(1.6),
  color: z.string().default('Green'),
  surfaceFinish: z.string().default('HASL'),
  copperWeight: z.string().default('1oz'),
  minTrace: z.string().default('6/6mil'),
  estimatedPrice: z.number().optional().nullable(),
  notes: z.string().optional().nullable(),
})

export const ZUpdatePcbOrderInput = z.object({
  id: z.string(),
  layers: z.number().int().positive().optional(),
  quantity: z.number().int().positive().optional(),
  thickness: z.number().positive().optional(),
  color: z.string().optional(),
  surfaceFinish: z.string().optional(),
  copperWeight: z.string().optional(),
  minTrace: z.string().optional(),
  notes: z.string().optional().nullable(),
})

export const ZDeletePcbOrderInput = z.object({ id: z.string() })

export type TGetPcbOrderInput = z.infer<typeof ZGetPcbOrderInput>
export type TCreatePcbOrderInput = z.infer<typeof ZCreatePcbOrderInput>
export type TUpdatePcbOrderInput = z.infer<typeof ZUpdatePcbOrderInput>
export type TDeletePcbOrderInput = z.infer<typeof ZDeletePcbOrderInput>

export const pcbOrderUserSelect = {
  id: true,
  username: true,
  email: true,
} as const

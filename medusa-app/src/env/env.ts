import { z } from 'zod'

const envSchema = z.object({
  EXPO_PUBLIC_MEDUSA_PUBLISHABLE_KEY: z.string().min(1),
  EXPO_PUBLIC_MEDUSA_REGION_ID: z.string().min(1),
})

export const env = envSchema.parse(process.env)

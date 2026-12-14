import { z } from 'zod'

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Project name must be at least 3 characters')
    .max(50, 'Project name cannot exceed 50 characters'),

  description: z
    .string()
    .trim()
    .max(500, 'Description cannot exceed 500 characters'),
})

export type ProjectFormData = z.infer<typeof projectSchema>

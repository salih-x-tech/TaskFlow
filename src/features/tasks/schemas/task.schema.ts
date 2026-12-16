import { z } from 'zod'

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Task title is required')
    .max(100, 'Task title cannot exceed 100 characters'),

  description: z
    .string()
    .trim()
    .max(500, 'Description cannot exceed 500 characters'),

  projectId: z
    .string()
    .min(1, 'Please select a project'),

  status: z.enum(['todo', 'in-progress', 'done']),

  priority: z.enum(['low', 'medium', 'high']),

  dueDate: z.union([z.literal(''), z.iso.date()]),
})

export type TaskFormData = z.infer<typeof taskSchema>

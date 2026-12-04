import { z } from 'zod'

export const questSchema = z.object({
  id: z.string(),
  title: z.string().min(1).refine((value) => value.trim().length > 0, 'Title cannot be blank'),
  description: z.string().optional(),
  type: z.enum(['daily', 'weekly', 'custom']),
  category: z.string().min(1).refine((value) => value.trim().length > 0, 'Category cannot be blank'),
  difficulty: z.enum(['easy', 'normal', 'hard']),
  rewardXp: z.number().int().safe().min(1),
  status: z.enum(['Planned', 'In-Progress', 'Done', 'Skipped']),
  createdAt: z.string(),
  completedAt: z.string().optional(),
})

export type Quest = z.infer<typeof questSchema>

export function defaultXpByDifficulty(diff: Quest['difficulty']) {
  if (diff === 'easy') return 20
  if (diff === 'normal') return 35
  return 60
}

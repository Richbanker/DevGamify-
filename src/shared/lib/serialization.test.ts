import { describe, expect, it } from 'vitest'
import { createDefaultUser } from '../../features/user/model/types'
import { appDataSchema } from './serialization'

const quest = {
  id: 'quest-1',
  title: 'Review React',
  type: 'daily',
  category: 'react',
  difficulty: 'easy',
  rewardXp: 20,
  status: 'Planned',
  createdAt: '2026-12-04T08:00:00Z',
}

const achievement = {
  id: 'achievement-1',
  title: 'First steps',
  description: 'Complete a quest',
  icon: '1',
  unlocked: false,
}

const data = {
  user: createDefaultUser(),
  quests: [quest],
  achievements: [achievement],
  stats: { streakDays: 0, weeklyDoneCount: 0, monthlyXp: 0, categoryTotals: {} },
}

describe('imported record IDs', () => {
  it('accepts distinct IDs, including empty collections', () => {
    expect(appDataSchema.safeParse({
      ...data,
      quests: [quest, { ...quest, id: 'quest-2' }],
      achievements: [achievement, { ...achievement, id: 'achievement-2' }],
    }).success).toBe(true)
    expect(appDataSchema.safeParse({ ...data, quests: [], achievements: [] }).success).toBe(true)
  })

  it('rejects duplicate quest IDs even when the titles differ', () => {
    const result = appDataSchema.safeParse({
      ...data,
      quests: [quest, { ...quest, title: 'Review TypeScript' }],
    })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues.map((issue) => issue.path)).toContainEqual(['quests'])
  })

  it('rejects duplicate achievement IDs', () => {
    const result = appDataSchema.safeParse({
      ...data,
      achievements: [achievement, { ...achievement, unlocked: true }],
    })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues.map((issue) => issue.path)).toContainEqual(['achievements'])
  })
})

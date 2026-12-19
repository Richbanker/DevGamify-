import { describe, it, expect } from 'vitest'
import { questSchema } from '../../quests/model/types'
import { addXp, needXp, createDefaultUser, userSchema } from './types'

describe('level and xp', () => {
  it('needXp follows formula', () => {
    expect(needXp(1)).toBe(200)
    expect(needXp(2)).toBe(350)
    expect(needXp(3)).toBe(500)
  })

  it('addXp levels up and carries remainder', () => {
    const u0 = createDefaultUser()
    const u1 = addXp(u0, 210)
    expect(u1.level).toBe(2)
    expect(u1.xp).toBe(10)
    expect(u1.nextLevelXp).toBe(350)
  })

  it('levels up correctly for a large reward from a noninitial level', () => {
    const user = { ...createDefaultUser(), level: 2, xp: 10, nextLevelXp: 350 }
    const levels = 10_000_000
    const reward = levels * 350 + 75 * levels * (levels - 1) + 7

    expect(addXp(user, reward)).toMatchObject({
      level: levels + 2,
      xp: 17,
      nextLevelXp: needXp(levels + 2),
    })
  })

  it('rejects XP that cannot be represented as a safe integer', () => {
    const user = createDefaultUser()
    const amount = Number.MAX_SAFE_INTEGER + 1

    expect(questSchema.shape.rewardXp.safeParse(amount).success).toBe(false)
    expect(addXp(user, amount)).toBe(user)
  })
  it('levels up at the exact threshold without leaving XP behind', () => {
    const user = { ...createDefaultUser(), xp: 199 }
    expect(addXp(user, 1)).toMatchObject({ level: 2, xp: 0, nextLevelXp: 350 })
  })

  it('carries the remainder after crossing multiple thresholds', () => {
    const user = createDefaultUser()
    expect(addXp(user, 557)).toMatchObject({ level: 3, xp: 7, nextLevelXp: 500 })
  })

  it.each([-1, 0.5, NaN, Infinity])('rejects invalid reward %s without changing the user', (amount) => {
    const user = createDefaultUser()
    expect(addXp(user, amount)).toBe(user)
  })
})

describe('imported user numeric fields', () => {
  it.each(['level', 'xp', 'nextLevelXp'] as const)('rejects unsafe integer in %s', (field) => {
    const user = createDefaultUser()
    expect(userSchema.safeParse({ ...user, [field]: Number.MAX_SAFE_INTEGER + 1 }).success).toBe(false)
    expect(userSchema.safeParse(user).success).toBe(true)
  })
})

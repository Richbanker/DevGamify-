import { z } from 'zod'

export const userSchema = z.object({
  id: z.string(),
  nickname: z.string(),
  avatarSeed: z.string(),
  level: z.number().int().safe().min(1),
  xp: z.number().int().safe().min(0),
  nextLevelXp: z.number().int().safe().min(1),
})

export type User = z.infer<typeof userSchema>

export function needXp(level: number) {
  return 200 + (level - 1) * 150
}

export function createDefaultUser(): User {
  const level = 1
  return {
    id: 'u1',
    nickname: 'Player',
    avatarSeed: 'Player',
    level,
    xp: 0,
    nextLevelXp: needXp(level),
  }
}

export function addXp(user: User, amount: number): User {
  if (!Number.isSafeInteger(amount) || amount < 0 ||
      !Number.isSafeInteger(user.xp) || user.xp < 0 ||
      !Number.isSafeInteger(user.level) || user.level < 1) {
    return user
  }

  const total = BigInt(user.xp) + BigInt(amount)
  const currentLevel = BigInt(user.level)
  const firstThreshold = 200n + (currentLevel - 1n) * 150n
  const costOf = (levels: bigint) =>
    levels * firstThreshold + 150n * levels * (levels - 1n) / 2n

  // Find how many consecutive level thresholds fit into the available XP.
  let low = 0n
  let high = total / firstThreshold
  while (low < high) {
    const middle = (low + high + 1n) / 2n
    if (costOf(middle) <= total) {
      low = middle
    } else {
      high = middle - 1n
    }
  }

  const level = Number(currentLevel + low)
  return { ...user, xp: Number(total - costOf(low)), level, nextLevelXp: needXp(level) }
}

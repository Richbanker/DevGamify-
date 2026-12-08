import { z } from 'zod'
import { userSchema } from '../../features/user/model/types'
import { questSchema } from '../../features/quests/model/types'
import { achievementSchema } from '../../features/achievements/model/types'
import { statsSchema } from '../../features/stats/model/types'

export const appDataSchema = z.object({
  user: userSchema,
  quests: z.array(questSchema).refine(
    (quests) => new Set(quests.map((quest) => quest.id)).size === quests.length,
    { message: 'Quest IDs must be unique' }
  ),
  achievements: z.array(achievementSchema).refine(
    (achievements) => new Set(achievements.map((achievement) => achievement.id)).size === achievements.length,
    { message: 'Achievement IDs must be unique' }
  ),
  stats: statsSchema,
})

export type AppData = z.infer<typeof appDataSchema>

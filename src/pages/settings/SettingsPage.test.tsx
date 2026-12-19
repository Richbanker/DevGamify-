import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SettingsPage } from './SettingsPage'
import { createDefaultUser } from '../../features/user/model/types'
import { useUserStore } from '../../features/user/store'
import { useQuestStore } from '../../features/quests/store'
import { useAchievementStore } from '../../features/achievements/store'
import { useStatsStore } from '../../features/stats/store'

const originalUser = useUserStore.getState().user
const originalQuests = useQuestStore.getState().quests
const originalAchievements = useAchievementStore.getState().achievements
const originalStats = useStatsStore.getState().stats

afterEach(() => {
  cleanup()
  useUserStore.setState({ user: originalUser })
  useQuestStore.setState({ quests: originalQuests })
  useAchievementStore.setState({ achievements: originalAchievements })
  useStatsStore.setState({ stats: originalStats })
})

function deferredFile(name: string) {
  let resolve!: (value: string) => void
  const pending = new Promise<string>((done) => { resolve = done })
  const file = new File([], name, { type: 'application/json' })
  Object.defineProperty(file, 'text', { value: () => pending })
  return { file, resolve }
}

function data(nickname: string) {
  return JSON.stringify({
    user: { ...createDefaultUser(), nickname },
    quests: [],
    achievements: [],
    stats: { streakDays: 0, weeklyDoneCount: 0, monthlyXp: 0, categoryTotals: {} },
  })
}

describe('JSON import ordering', () => {
  it('keeps the most recently selected file even if an earlier read finishes last', async () => {
    render(<SettingsPage />)
    const input = screen.getByLabelText('Импорт JSON')
    const first = deferredFile('first.json')
    const second = deferredFile('second.json')
    fireEvent.change(input, { target: { files: [first.file] } })
    fireEvent.change(input, { target: { files: [second.file] } })

    await act(async () => { second.resolve(data('Latest')) })
    expect(useUserStore.getState().user.nickname).toBe('Latest')
    await act(async () => { first.resolve(data('Stale')) })
    expect(useUserStore.getState().user.nickname).toBe('Latest')
  })
})

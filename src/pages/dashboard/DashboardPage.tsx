import { Card } from '../../shared/ui/Card'
import { useUserStore } from '../../features/user/store'
import { useStatsStore } from '../../features/stats/store'
import { Progress } from '../../shared/ui/Progress'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useMemo } from 'react'
import { addDays, rangeDays, startOfDay } from '../../shared/lib/date'
import { useQuestStore } from '../../features/quests/store'
import { Button } from '../../shared/ui/Button'

export function DashboardPage() {
  const { user } = useUserStore()
  const statsStore = useStatsStore()
  const questStore = useQuestStore()

  const data = useMemo(() => {
    const today = new Date()
    const days = rangeDays(addDays(today, -29), today)
    const xpByDay = new Map<number, number>()
    for (const q of questStore.quests) {
      if (q.status !== 'Done') continue
      const completed = new Date(q.completedAt || q.createdAt)
      if (!Number.isFinite(completed.getTime())) continue
      const day = startOfDay(completed).getTime()
      xpByDay.set(day, (xpByDay.get(day) ?? 0) + q.rewardXp)
    }
    return days.map((d) => ({ day: d.toLocaleDateString(), xp: xpByDay.get(d.getTime()) ?? 0 }))
  }, [questStore.quests])

  return (
    <div className="dg-dashboard grid gap-5 md:grid-cols-2">
      <section className="dg-intro md:col-span-2" aria-labelledby="dashboard-title">
        <p>Панель прогресса</p>
        <h1 id="dashboard-title">Твой следующий уровень</h1>
        <p>Следи за активностью и добавляй квесты на день или неделю.</p>
      </section>

      <Card className="dg-metric">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-500">Уровень</div>
            <div className="text-2xl font-semibold">{user.level}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">XP</div>
            <div className="text-2xl font-semibold">
              {user.xp} / {user.nextLevelXp}
            </div>
          </div>
        </div>
        <div className="mt-3">
          <Progress value={user.xp} max={user.nextLevelXp} />
        </div>
        <div className="mt-3 text-sm text-slate-500">Стрик: {statsStore.stats.streakDays} дней</div>
      </Card>

      <Card className="dg-metric">
        <div className="text-sm text-slate-500">За неделю</div>
        <div className="text-2xl font-semibold">{statsStore.stats.weeklyDoneCount} квестов</div>
        <div className="mt-2 text-sm text-slate-500">XP за месяц: {statsStore.stats.monthlyXp}</div>
      </Card>

      <Card className="md:col-span-2">
        <h2 className="mb-2 text-base font-semibold">Активность за 30 дней</h2>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="xp" stroke="var(--dg-chart)" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="md:col-span-2">
        <h2 className="mb-3 text-base font-semibold">Быстро добавить квест</h2>
        <div className="dg-actions flex flex-wrap items-center gap-2">
          <Button
            onClick={() => {
              const id = Math.random().toString(36).slice(2)
              questStore.add({
                id,
                title: 'Ежедневный квест',
                type: 'daily',
                category: 'general',
                difficulty: 'normal',
                rewardXp: 35,
                status: 'Planned',
                createdAt: new Date().toISOString(),
              })
            }}
          >
            Ежедневный квест
          </Button>
          <Button
            onClick={() => {
              const id = Math.random().toString(36).slice(2)
              questStore.add({
                id,
                title: 'Еженедельный квест',
                type: 'weekly',
                category: 'general',
                difficulty: 'hard',
                rewardXp: 60,
                status: 'Planned',
                createdAt: new Date().toISOString(),
              })
            }}
          >
            Еженедельный квест
          </Button>
          <Button
            onClick={() => {
              const id = Math.random().toString(36).slice(2)
              questStore.add({
                id,
                title: 'Кастомный квест',
                type: 'custom',
                category: 'react',
                difficulty: 'easy',
                rewardXp: 20,
                status: 'Planned',
                createdAt: new Date().toISOString(),
              })
            }}
          >
            Добавить кастомный квест
          </Button>
        </div>
      </Card>
    </div>
  )
}

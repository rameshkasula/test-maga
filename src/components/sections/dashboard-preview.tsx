import { Card } from '@/components/ui/card'
import { useDashboardMetrics } from '@/hooks/use-dashboard-metrics'
import { cn } from '@/lib/utils'
import { Activity, Inbox, LineChart, Loader2 } from 'lucide-react'

const inboxItems = [
  {
    name: 'Rohit — MotorFix',
    detail: 'Oil service',
    sentiment: 'negative',
    message: 'Wait time was long. Can we speed up drop-off?',
  },
  {
    name: 'Ananya — Glow Spa',
    detail: 'Facial session',
    sentiment: 'positive',
    message: 'Staff was super sweet. Booking again next month!',
  },
  {
    name: 'Prakash — ChillBrew',
    detail: 'Birthday catering',
    sentiment: 'neutral',
    message: 'Food was great, but delivery arrived 10 mins late.',
  },
]

export const DashboardPreview = () => {
  const { data, isLoading } = useDashboardMetrics()

  return (
    <section className="bg-midnight py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">Live insights</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">A review command center that shows exactly what changed</h2>
            <p className="mt-4 text-lg text-slate-200">
              Watch review velocity, sentiment breakdown, and unresolved feedback in one glance. Everything updates in real time via
              React Query, so your team can respond instantly.
            </p>
          </div>
          <Card className="border-none bg-white/10 p-6 text-sm text-slate-100">
            <div className="flex items-center gap-3">
              <LineChart className="h-5 w-5 text-brand-200" />
              <span className="font-semibold">Weekly highlights</span>
            </div>
            <ul className="mt-4 space-y-2">
              <li>✅ +18% more reviews vs last week</li>
              <li>✅ 9 negative tickets resolved</li>
              <li>✅ Staff insights synced to HQ</li>
            </ul>
          </Card>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <Card className="border-none bg-white p-6 text-midnight">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <Activity className="h-4 w-4" />
              Review trajectory
            </div>
            {isLoading ? (
              <div className="flex h-48 items-center justify-center text-slate-400">
                <Loader2 className="h-6 w-6 animate-spin" /> Fetching secure analytics…
              </div>
            ) : (
              <>
                <div className="mt-6 grid gap-6 sm:grid-cols-4">
                  <div>
                    <p className="text-sm text-slate-500">Rating</p>
                    <p className="text-3xl font-semibold text-midnight">{data?.rating.toFixed(1)}★</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Total reviews</p>
                    <p className="text-3xl font-semibold text-midnight">{data?.totalReviews.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Response rate</p>
                    <p className="text-3xl font-semibold text-midnight">{data?.responseRate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Weekly growth</p>
                    <p className="text-3xl font-semibold text-emerald-500">{data?.weeklyGrowth}</p>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  {data?.trend.map((week) => (
                    <div key={week.label} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-midnight">{week.label}</span>
                        <span className="text-slate-500">
                          {week.positive} positive • {week.negative} private
                        </span>
                      </div>
                      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="bg-brand-500"
                          style={{ width: `${(week.positive / (week.positive + week.negative)) * 100}%` }}
                        />
                        <div className="bg-rose-400/80" style={{ flex: 1 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>

          <Card className="border-none bg-white p-6 text-midnight">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <Inbox className="h-4 w-4" />
              Feedback inbox preview
            </div>
            <p className="mt-2 text-sm text-slate-500">Auto-triage negative feedback before it hits Google.</p>
            <div className="mt-6 space-y-4">
              {inboxItems.map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-100 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-midnight">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.detail}</p>
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-semibold',
                        item.sentiment === 'positive' && 'bg-emerald-50 text-emerald-600',
                        item.sentiment === 'neutral' && 'bg-amber-50 text-amber-600',
                        item.sentiment === 'negative' && 'bg-rose-50 text-rose-600',
                      )}
                    >
                      {item.sentiment}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{item.message}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

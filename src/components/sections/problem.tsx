import { Card } from '@/components/ui/card'
import { painPoints } from '@/data/site-content'
import { AlertTriangle } from 'lucide-react'

export const ProblemSection = () => (
  <section id="problem" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Why now</p>
      <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">Local businesses struggle to get reviews</h2>
      <p className="mt-4 text-lg text-slate-600">
        Customers rarely leave reviews on their own, and a single negative comment can dent credibility. ReviewFlow automates
        the follow-up so you capture love when it is fresh.
      </p>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {painPoints.map((point) => (
        <Card key={point.title} className="border-slate-200 p-6">
          <div className="flex items-center gap-2 text-brand-600">
            <AlertTriangle className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wide">{point.title}</span>
          </div>
          <p className="mt-6 text-4xl font-semibold text-midnight">{point.stat}</p>
          <p className="mt-2 text-slate-600">{point.description}</p>
        </Card>
      ))}
    </div>
  </section>
)

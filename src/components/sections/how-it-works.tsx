import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { steps } from '@/data/site-content'
import { ArrowRightCircle } from 'lucide-react'

export const HowItWorksSection = () => (
  <section id="how-it-works" className="bg-slate-50/70 py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">3-step workflow</p>
        <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">From visit to 5-star review in minutes</h2>
        <p className="mt-4 text-lg text-slate-600">
          ReviewFlow keeps the conversation going on WhatsApp and filters the response so only delighted customers go public.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <Card key={step.title} className="flex flex-col gap-5 border-none bg-white p-6 shadow-soft">
            <Badge variant="outline" className="w-fit border-brand-200 text-xs font-semibold uppercase tracking-wide text-brand-600">
              {step.badge}
            </Badge>
            <h3 className="text-xl font-semibold text-midnight">{step.title}</h3>
            <p className="text-slate-600">{step.description}</p>
            <ArrowRightCircle className="mt-auto h-6 w-6 text-brand-500" />
          </Card>
        ))}
      </div>
    </div>
  </section>
)

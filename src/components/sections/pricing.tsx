import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { pricingPlans, languages } from '@/data/site-content'
import { cn } from '@/lib/utils'
import type { PlanName } from '@/store/use-reviewflow-store'
import { useReviewFlowStore } from '@/store/use-reviewflow-store'
import { Check } from 'lucide-react'

export const PricingSection = () => {
  const { selectedPlan, setPlan, selectedLanguage, setLanguage } = useReviewFlowStore()

  return (
    <section id="pricing" className="bg-slate-50/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Pricing</p>
            <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">Affordable for neighbourhood businesses</h2>
            <p className="mt-4 text-lg text-slate-600">
              Every plan includes WhatsApp automation, sentiment routing, analytics, and onboarding. Choose your language
              preference and scale with your team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 text-sm text-slate-500">
            <span className="rounded-full bg-brand-500/10 px-3 py-1 font-semibold text-brand-600">Preferred language</span>
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={cn(
                  'rounded-full px-3 py-1 font-medium transition',
                  lang === selectedLanguage ? 'bg-brand-500/10 text-brand-600' : 'text-slate-500 hover:text-midnight',
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                'flex h-full flex-col gap-6 border-2 p-6 transition',
                plan.accent ? 'bg-white shadow-soft' : 'bg-white/90',
                plan.name === selectedPlan ? 'border-brand-400 shadow-soft' : 'border-transparent',
              )}
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{plan.name}</p>
                <p className="mt-2 text-4xl font-semibold text-midnight">{plan.price}</p>
                <p className="text-sm text-slate-500">{plan.period}</p>
              </div>
              <p className="text-slate-600">{plan.description}</p>
              <ul className="space-y-3 text-sm text-slate-600">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={cn('mt-auto', plan.accent && 'bg-brand-500 text-white hover:bg-brand-600')}
                variant={plan.accent ? 'default' : 'outline'}
                onClick={() => setPlan(plan.name as PlanName)}
              >
                {plan.name === 'Pro' ? 'Talk to us' : 'Start free trial'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

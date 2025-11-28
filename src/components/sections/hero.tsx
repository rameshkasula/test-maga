import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { heroContent } from '@/data/site-content'
import { cn } from '@/lib/utils'
import { useReviewFlowStore } from '@/store/use-reviewflow-store'
import { MessageCircle, ShieldCheck, Star, Zap } from 'lucide-react'

const highlights = [
  {
    title: 'Smart routing',
    description: 'Positive reviewers jump to Google, unhappy customers stay private.',
    icon: ShieldCheck,
  },
  {
    title: 'WhatsApp first',
    description: '98% open rate with automated, friendly nudges.',
    icon: MessageCircle,
  },
  {
    title: 'Faster growth',
    description: 'Teams see up to 5× more 5-star ratings in 60 days.',
    icon: Zap,
  },
]

const sampleConversation = [
  { speaker: 'ReviewFlow', message: 'Hi Aditi! Thanks for visiting Glow Spa. Mind sharing how we did today?', sentiment: 'neutral' },
  { speaker: 'Aditi', message: 'Loved the therapist. 5/5 ✨', sentiment: 'positive' },
  { speaker: 'ReviewFlow', message: 'Amazing! Could you drop the same love on Google? Here’s the link 👉', sentiment: 'positive' },
]

export const HeroSection = () => {
  const { toggleDemo } = useReviewFlowStore()

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white">
      <div className="absolute inset-x-0 top-10 z-0 h-64 bg-grid-glow opacity-60" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 pb-24 pt-20 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:px-8">
        <div className="space-y-8">
          <Badge variant="secondary" className="bg-white/80 text-brand-600 shadow-sm">
            {heroContent.tagline}
          </Badge>
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-midnight sm:text-5xl lg:text-6xl">
              {heroContent.title}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600 sm:text-xl">
              {heroContent.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="bg-brand-500 text-base text-white shadow-soft hover:bg-brand-600">
              {heroContent.primaryCta}
            </Button>
            <Button size="lg" variant="outline" className="border-slate-200 text-base" onClick={() => toggleDemo(true)}>
              {heroContent.secondaryCta}
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            {heroContent.trustSignals.map((signal) => (
              <div key={signal} className="flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-400" />
                {signal}
              </div>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {highlights.map((item) => (
              <Card key={item.title} className="border-none bg-white/90 p-4 shadow-soft">
                <div className="mb-3 flex items-center gap-2 text-brand-600">
                  <item.icon className="h-4 w-4" />
                  <span className="text-xs font-medium uppercase tracking-wide">{item.title}</span>
                </div>
                <p className="text-sm text-slate-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-none bg-white/90 p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Live WhatsApp journey</p>
                <p className="text-2xl font-semibold text-midnight">Smart sentiment filter</p>
              </div>
              <Badge variant="outline" className="border-brand-200 text-brand-600">
                98% open rate
              </Badge>
            </div>
            <div className="mt-6 space-y-4">
              {sampleConversation.map((bubble) => (
                <div
                  key={bubble.message}
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm',
                    bubble.speaker === 'ReviewFlow'
                      ? 'ml-auto rounded-tr-sm bg-brand-500/10 text-brand-700'
                      : 'rounded-tl-sm bg-slate-100 text-slate-700',
                  )}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {bubble.speaker}
                  </p>
                  <p>{bubble.message}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-midnight">Sentiment logic</p>
              <p className="mt-1">Positive → Google link • Negative → private inbox • Neutral → follow-up template</p>
            </div>
          </Card>
          <Card className="border-none bg-midnight text-white shadow-soft">
            <div className="flex items-center gap-3">
              <Star className="h-10 w-10 text-amber-400" />
              <div>
                <p className="text-4xl font-semibold">4.9★</p>
                <p className="text-sm text-slate-200">Average rating across ReviewFlow brands</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
              <div>
                <p className="text-2xl font-semibold text-white">24/7</p>
                Automation even after hours
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">6 languages</p>
                Friendly templates for every region
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

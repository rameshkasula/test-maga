import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { testimonials } from '@/data/site-content'

export const TestimonialsSection = () => (
  <section className="py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Loved by local teams</p>
        <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">Owners finally get the reviews they deserve</h2>
        <p className="mt-4 text-lg text-slate-600">
          Clinics, cafes, and service brands rely on ReviewFlow to keep the love flowing onto Google — without extra staff.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name} className="flex h-full flex-col gap-6 border-slate-100 p-6 shadow-sm">
            <p className="text-lg text-midnight">
              “{t.quote}”
            </p>
            <div className="mt-auto flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{t.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-midnight">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500">{t.metric}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
)

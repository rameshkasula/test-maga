import { Button } from '@/components/ui/button'
import { heroContent } from '@/data/site-content'
import { cn } from '@/lib/utils'
import { useReviewFlowStore } from '@/store/use-reviewflow-store'

const navLinks = [
  { label: 'Problem', href: '#problem' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const SiteHeader = () => {
  const { toggleDemo } = useReviewFlowStore()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2 text-lg font-semibold text-midnight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white shadow-soft">
            RF
          </span>
          ReviewFlow
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-midnight"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden text-sm font-medium md:inline-flex" onClick={() => toggleDemo(true)}>
            {heroContent.secondaryCta}
          </Button>
          <Button className={cn('bg-brand-500 text-white shadow-soft hover:bg-brand-600')}>
            {heroContent.primaryCta}
          </Button>
        </div>
      </div>
    </header>
  )
}

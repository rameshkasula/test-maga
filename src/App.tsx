import { DemoBanner } from '@/components/demo-banner'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { DashboardPreview } from '@/components/sections/dashboard-preview'
import { FaqSection } from '@/components/sections/faq'
import { FeaturesSection } from '@/components/sections/features'
import { HeroSection } from '@/components/sections/hero'
import { HowItWorksSection } from '@/components/sections/how-it-works'
import { PricingSection } from '@/components/sections/pricing'
import { ProblemSection } from '@/components/sections/problem'
import { TestimonialsSection } from '@/components/sections/testimonials'

function App() {
  return (
    <div className="min-h-screen bg-white text-midnight">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <FeaturesSection />
        <DashboardPreview />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <DemoBanner />
    </div>
  )
}

export default App

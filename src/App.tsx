import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { HowItWorks } from './components/HowItWorks'
import { Features } from './components/Features'
import { DashboardPreview } from './components/DashboardPreview'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Problem />
          <section id="how-it-works">
            <HowItWorks />
          </section>
          <section id="features">
            <Features />
          </section>
          <DashboardPreview />
          <section id="testimonials">
            <Testimonials />
          </section>
          <section id="pricing">
            <Pricing />
          </section>
          <section id="faq">
            <FAQ />
          </section>
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}

export default App

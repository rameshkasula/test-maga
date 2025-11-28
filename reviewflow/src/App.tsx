import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  HeartHandshake,
  Languages,
  MessageCircleMore,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Zap,
} from 'lucide-react'

import heroIllustration from './assets/react.svg'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useAnalytics } from '@/hooks/useAnalytics'
import { type LanguageOption, useUIStore } from '@/store/ui-store'

const INDUSTRIES = [
  'Restaurants & cafés',
  'Dentists & clinics',
  'Salons & spas',
  'Car repair workshops',
  'Pet care & grooming',
  'Home & field services',
]

const PROBLEMS = [
  {
    stat: '84% of owners',
    text: 'say customers forget to review unless they follow up manually.',
  },
  {
    stat: '1 bad review',
    text: 'can reduce new bookings by 30% when left unmanaged.',
  },
  {
    stat: '6 apps',
    text: 'is the average tool stack small teams juggle for feedback and CRM.',
  },
]

const STEPS = [
  {
    title: 'Add your customer',
    detail: 'Upload via CSV, connect POS, or quick-add right inside WhatsApp.',
  },
  {
    title: 'Send smart WhatsApp request',
    detail: 'Automated flows use your tone, timing, and preferred language.',
  },
  {
    title: 'Route feedback automatically',
    detail:
      'Happy customers jump to Google. Unhappy feedback stays private in ReviewFlow.',
  },
]

const FEATURES = [
  {
    title: 'WhatsApp review automation',
    description:
      'Instant or scheduled requests with personalized templates and media support.',
    icon: MessageCircleMore,
  },
  {
    title: 'Smart sentiment routing',
    description:
      'Positive feedback goes public, negative feedback opens a resolution ticket.',
    icon: ShieldCheck,
  },
  {
    title: 'Customer feedback inbox',
    description:
      'Track every comment with tags, owners, and status updates in one board.',
    icon: HeartHandshake,
  },
  {
    title: 'Review analytics dashboard',
    description:
      'Spot weekly spikes, service-level trends, and message-to-review conversion.',
    icon: BarChart3,
  },
  {
    title: 'Google Business sync',
    description:
      'Pull your live Google reviews, respond faster, and prove impact instantly.',
    icon: Globe,
  },
  {
    title: 'Multi-user workspace',
    description:
      'Add managers or staff in seconds with role-based alerts and approvals.',
    icon: UserRound,
  },
]

const TEMPLATE_FLOWS = [
  {
    title: 'Friendly nudges',
    body: '“Hi Ananya! Thanks for trusting GreenLeaf Dental. Mind sharing a 5-star review? It keeps our team smiling.”',
    tags: ['High engagement', 'Emoji ready'],
  },
  {
    title: 'Detailed follow-up',
    body: '“Hi Rahul, how was the AC service today? Rate your experience from 1-5 so we can improve. 4-5 loads the Google link instantly.”',
    tags: ['Service visits', 'Dual language'],
  },
  {
    title: 'VIP gesture',
    body: '“Namaste! As a valued member, your feedback helps us grow. Could you drop a quick 5-star note for the spa crew?”',
    tags: ['Memberships', 'High spenders'],
  },
]

const AUTOMATION_TRIGGERS = [
  {
    name: 'Instant send',
    description: 'Fire the WhatsApp flow immediately after billing or checkout.',
    metric: '98% open rate',
  },
  {
    name: 'Visit follow-up',
    description: 'Schedule the ask 4 hours after an appointment or delivery.',
    metric: '4x more replies',
  },
  {
    name: 'Weekly round-up',
    description: 'Batch message all customers served during a slow week.',
    metric: '+37% reviews',
  },
]

const LANGUAGES: Array<{ label: LanguageOption; script: string }> = [
  { label: 'English', script: 'Get more 5★ Google reviews in under 60 seconds.' },
  { label: 'Hindi', script: 'बस 60 सेकंड में 5-स्टार गूगल रिव्यू पाएं।' },
  { label: 'Tamil', script: 'ஒரு நிமிடத்தில் 5-நட்சத்திர Google மதிப்பாய்வுகள்.' },
  { label: 'Telugu', script: '60 సెకన్లలో 5-స్టార్ గూగుల్ సమీక్షలు పొందండి.' },
  { label: 'Kannada', script: 'ಕೆವಲ 60 ಸೆಕೆಂಡುಗಳಲ್ಲಿ 5-ಸ್ಟಾರ್ Google ವಿಮರ್ಶೆಗಳು.' },
  { label: 'Malayalam', script: '60 സെക്കന്റിനകം 5-സ്റ്റാർ ഗൂഗിൾ റിവ്യൂകൾ നേടൂ.' },
]

const TESTIMONIALS = [
  {
    name: 'Dr. Kavya',
    role: 'Founder, BrightSmiles Dental',
    quote:
      'We doubled our monthly Google reviews without adding front-office workload. Patients actually reply to WhatsApp.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Owner, Torque Auto Garage',
    quote:
      'Negative reviews now become private tickets. Our rating jumped from 3.9 to 4.7 in 8 weeks.',
  },
  {
    name: 'Sara Dsouza',
    role: 'GM, Tranquil Spa',
    quote:
      'Templates in local languages feel human. Staff just mark a service complete, ReviewFlow handles the rest.',
  },
]

const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For solo founders or single locations',
    monthly: 49,
    yearly: 39,
    highlights: ['Up to 500 WhatsApp sends / mo', '1 business location', 'Live chat support'],
  },
  {
    name: 'Growth',
    tagline: 'Most popular for scaling teams',
    monthly: 89,
    yearly: 69,
    highlights: [
      'Unlimited review automations',
      '3 locations + role-based seats',
      'Advanced analytics & exports',
    ],
  },
  {
    name: 'Pro',
    tagline: 'For agencies & franchises',
    monthly: 149,
    yearly: 119,
    highlights: ['10 locations included', 'API + POS integrations', 'Dedicated success manager'],
  },
]

const FAQS = [
  {
    question: 'Does ReviewFlow violate WhatsApp rules?',
    answer:
      'No. We use WhatsApp approved templates and opt-ins, so your messages stay compliant and high-deliverability.',
  },
  {
    question: 'Will negative reviews still show on Google?',
    answer:
      'Only if the customer chooses to publish. Otherwise the feedback is logged privately so you can respond internally.',
  },
  {
    question: 'How long does onboarding take?',
    answer:
      'Most local businesses launch in under 5 minutes using our CSV import or WhatsApp quick add feature.',
  },
  {
    question: 'Is there multi-language support?',
    answer:
      'Yes. English + 5 Indian languages are built-in, and you can add unlimited custom templates in any language.',
  },
]

function App() {
  const { pricingCycle, setPricingCycle, selectedLanguage, setLanguage } = useUIStore()
  const {
    data: analytics,
    isLoading: analyticsLoading,
    isFetching: analyticsFetching,
    refetch: refetchAnalytics,
  } = useAnalytics()

  return (
    <div className="min-h-screen bg-[#f5f8ff]">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 text-slate-900 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-6 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white">
                RF
              </div>
              <div>
                <p className="text-xl font-semibold">ReviewFlow</p>
                <p className="text-sm text-slate-500">WhatsApp review automation</p>
              </div>
            </div>
            <nav className="flex items-center gap-4 text-sm font-medium text-slate-500">
              <a className="hover:text-brand" href="#features">
                Features
              </a>
              <a className="hover:text-brand" href="#analytics">
                Analytics
              </a>
              <a className="hover:text-brand" href="#pricing">
                Pricing
              </a>
              <Button variant="outline">Try demo</Button>
            </nav>
          </div>
          <Badge variant="success" className="w-fit">
            Designed for India’s local businesses
          </Badge>
          <div className="grid gap-10 rounded-[40px] bg-gradient-to-br from-white via-white to-brand/10 p-10 shadow-xl">
            <div className="grid gap-8 md:grid-cols-[2fr,1fr] md:items-center">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-wide text-brand">
                  <MessageCircleMore className="h-4 w-4" /> WhatsApp-first review engine
                </div>
                <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                  Get 5x more Google reviews with WhatsApp automation built for small businesses.
                </h1>
                <p className="text-lg text-slate-600">
                  ReviewFlow asks every customer for feedback, protects you from negative surprises, and turns happy visitors
                  into 5-star Google advocates automatically.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="gap-2">
                    Start free trial <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2">
                    See live demo <Sparkles className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <p className="text-3xl font-bold">98%</p>
                    <p className="text-slate-500">WhatsApp open rate</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">4.7⭐</p>
                    <p className="text-slate-500">Average rating after 60 days</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">24/7</p>
                    <p className="text-slate-500">Automation working for you</p>
                  </div>
                </div>
              </div>
              <Card className="bg-white/90 text-center">
                <CardHeader>
                  <CardTitle>Smart sentiment flow</CardTitle>
                  <CardDescription>Positive → Google review. Negative → Private inbox.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img
                    src={heroIllustration}
                    alt="Illustration"
                    className="mx-auto h-32 w-32 opacity-70"
                  />
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                    <p className="font-semibold text-slate-900">“Hey Meera, thanks for visiting Glow Salon!”</p>
                    <p className="text-slate-600">How was your experience today?</p>
                    <div className="mt-4 grid gap-3">
                      <Button variant="secondary" className="w-full justify-between">
                        Loved it
                        <Star className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" className="w-full justify-between">
                        Needs work
                        <ShieldCheck className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white/60 p-6 sm:grid-cols-2">
              {INDUSTRIES.map((industry) => (
                <div key={industry} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <CheckCircle2 className="h-5 w-5 text-accent" /> {industry}
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="mt-20 grid gap-10 rounded-[32px] bg-white/90 p-10" id="problems">
          <div className="max-w-2xl space-y-3">
            <Badge variant="outline">Why ReviewFlow</Badge>
            <h2 className="text-3xl font-bold">Local businesses struggle to get reviews.</h2>
            <p className="text-lg text-slate-600">
              Customers rarely post reviews without a reminder, and negative comments can hurt overnight. ReviewFlow fixes the
              process with WhatsApp-first automation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((problem) => (
              <Card key={problem.stat} className="bg-slate-50">
                <p className="text-2xl font-bold text-slate-900">{problem.stat}</p>
                <p className="mt-2 text-slate-600">{problem.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-20" id="how-it-works">
          <div className="flex flex-col gap-8 rounded-[32px] border border-slate-200 bg-white/80 p-10">
            <div className="flex flex-col gap-3">
              <Badge variant="outline">How it works</Badge>
              <h2 className="text-3xl font-bold">3 steps to boost your Google rating.</h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {STEPS.map((step, index) => (
                <Card key={step.title} className="bg-slate-50">
                  <p className="text-sm font-semibold text-brand">Step {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-slate-600">{step.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20" id="features">
          <div className="flex flex-col gap-6">
            <div className="max-w-3xl space-y-4">
              <Badge variant="outline">Core features</Badge>
              <h2 className="text-3xl font-bold">Automate review requests, protect your rating, and see what matters.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {FEATURES.map((feature) => (
                <Card key={feature.title} className="bg-white/90">
                  <feature.icon className="h-10 w-10 rounded-2xl bg-brand/10 p-2 text-brand" />
                  <CardHeader className="mb-0 mt-4 p-0">
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-10 rounded-[32px] border border-slate-200 bg-white/90 p-10" id="analytics">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <Badge variant="outline">Dashboard preview</Badge>
              <h2 className="text-3xl font-bold">Real-time sentiment, conversion, and inbox health.</h2>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-2"
                  onClick={() => refetchAnalytics()}
                  disabled={analyticsFetching}
                >
                  {analyticsFetching ? 'Updating...' : 'Refresh metrics'}
                  <Zap className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Powered by TanStack React Query</TooltipContent>
            </Tooltip>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
            <Card className="bg-slate-900 text-white">
              <CardHeader>
                <CardTitle>Review funnel</CardTitle>
                <CardDescription className="text-slate-200">
                  {analyticsLoading ? 'Loading latest data...' : 'Updated seconds ago via live sync.'}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-4xl font-bold">{analytics?.totalReviews ?? '—'}</p>
                    <p className="text-sm text-slate-300">Reviews captured this quarter</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold">{analytics ? `${Math.round(analytics.positiveRate * 100)}%` : '—'}</p>
                    <p className="text-sm text-slate-300">Positive sentiment</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold">{analytics?.responseTime ?? '—'}</p>
                    <p className="text-sm text-slate-300">Avg. follow-up time</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-300">Top automation channels</p>
                  <div className="mt-3 space-y-3">
                    {analytics?.topChannels.map((channel) => (
                      <div key={channel.name} className="flex items-center justify-between text-sm">
                        <span>{channel.name}</span>
                        <span className="font-semibold">{channel.conversion}%</span>
                      </div>
                    )) || (
                      <p className="text-sm text-slate-300">Waiting for data...</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Languages in play</CardTitle>
                <CardDescription>Switch languages to see scripted flows.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <Button
                      key={lang.label}
                      variant={selectedLanguage === lang.label ? 'secondary' : 'outline'}
                      size="sm"
                      onClick={() => setLanguage(lang.label)}
                    >
                      <Languages className="mr-2 h-4 w-4" /> {lang.label}
                    </Button>
                  ))}
                </div>
                <p className="rounded-2xl bg-slate-50 p-4 text-base text-slate-700">
                  {LANGUAGES.find((lang) => lang.label === selectedLanguage)?.script}
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <ShieldCheck className="h-4 w-4" />
                  Privacy-first. Negative reviews remain internal unless you choose otherwise.
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-20 grid gap-8 rounded-[32px] bg-white/90 p-10">
          <div className="space-y-3">
            <Badge variant="outline">Templates & flows</Badge>
            <h2 className="text-3xl font-bold">Choose a tone, set triggers, and let ReviewFlow deliver.</h2>
          </div>
          <Tabs defaultValue="templates" className="w-full">
            <TabsList>
              <TabsTrigger value="templates">Message templates</TabsTrigger>
              <TabsTrigger value="automations">Automation triggers</TabsTrigger>
            </TabsList>
            <TabsContent value="templates">
              <div className="grid gap-6 md:grid-cols-3">
                {TEMPLATE_FLOWS.map((template) => (
                  <Card key={template.title} className="bg-slate-50">
                    <CardHeader className="gap-2">
                      <CardTitle className="text-xl">{template.title}</CardTitle>
                      <CardDescription className="text-base text-slate-600">{template.body}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {template.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="automations">
              <div className="grid gap-4 md:grid-cols-3">
                {AUTOMATION_TRIGGERS.map((automation) => (
                  <Card key={automation.name} className="bg-slate-50">
                    <CardHeader>
                      <CardTitle>{automation.name}</CardTitle>
                      <CardDescription>{automation.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm font-semibold text-brand">{automation.metric}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mt-20 grid gap-6 rounded-[32px] border border-slate-200 bg-white/90 p-10">
          <div className="flex flex-col gap-2">
            <Badge variant="outline">Loved by local teams</Badge>
            <h2 className="text-3xl font-bold">Testimonials from real businesses.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <Card key={testimonial.name} className="bg-slate-50">
                <Star className="h-8 w-8 text-amber-400" />
                <p className="mt-4 text-lg text-slate-700">“{testimonial.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{testimonial.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-20" id="pricing">
          <div className="rounded-[32px] bg-slate-900 p-10 text-white">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <Badge variant="default" className="bg-white/10 text-white">
                  Pricing built for small & local businesses
                </Badge>
                <h2 className="text-3xl font-bold">
                  Affordable plans with unlimited team members and transparent usage.
                </h2>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/20 p-2">
                <Button
                  size="sm"
                  variant={pricingCycle === 'monthly' ? 'secondary' : 'ghost'}
                  onClick={() => setPricingCycle('monthly')}
                >
                  Monthly
                </Button>
                <Button
                  size="sm"
                  variant={pricingCycle === 'yearly' ? 'secondary' : 'ghost'}
                  onClick={() => setPricingCycle('yearly')}
                >
                  Yearly <span className="ml-1 rounded-full bg-emerald-400/20 px-2 text-xs">Save 20%</span>
                </Button>
              </div>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PRICING_PLANS.map((plan) => (
                <Card key={plan.name} className="bg-white/95 text-slate-900">
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.tagline}</CardDescription>
                    <p className="mt-4 text-4xl font-bold">
                      ₹{pricingCycle === 'monthly' ? plan.monthly : plan.yearly}
                      <span className="text-base font-medium text-slate-500">/seat</span>
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {plan.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="h-4 w-4 text-accent" /> {item}
                      </div>
                    ))}
                    <Button className="w-full">Start free trial</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-6 rounded-[32px] bg-white/90 p-10">
          <div className="space-y-2">
            <Badge variant="outline">Questions</Badge>
            <h2 className="text-3xl font-bold">FAQ</h2>
            <p className="text-slate-600">Everything you need to know about automation, compliance, and privacy.</p>
          </div>
          <Accordion type="single" collapsible>
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mt-20 rounded-[32px] border border-slate-200 bg-white/90 p-10 text-center">
          <Badge variant="outline" className="mx-auto w-fit">
            Ready when you are
          </Badge>
          <h2 className="mt-4 text-3xl font-bold">Stop chasing reviews. Let ReviewFlow handle it.</h2>
          <p className="mt-2 text-slate-600">
            Try ReviewFlow free for 14 days. No credit card required, no complex setup.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="gap-2">
              Start free trial <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              Book a strategy call <PhoneCall className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
            <ShieldCheck className="h-4 w-4" /> Privacy-first • No spam • Cancel anytime
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-4 border-t border-slate-200 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ReviewFlow. Built for India’s thriving local businesses.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#about" className="hover:text-brand">
              About
            </a>
            <a href="#contact" className="hover:text-brand">
              Contact
            </a>
            <a href="#terms" className="hover:text-brand">
              Terms
            </a>
            <a href="#privacy" className="hover:text-brand">
              Privacy
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App

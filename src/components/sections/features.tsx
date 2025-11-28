import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { featureGroups } from '@/data/site-content'
import { CheckCircle2, MessageCircle } from 'lucide-react'

const templates = [
  {
    value: 'formal',
    label: 'Formal',
    copy: 'Hello {{firstName}}, thank you for visiting {{business}} today. Would you mind rating us on Google? Your feedback keeps our team accountable.',
  },
  {
    value: 'friendly',
    label: 'Friendly',
    copy: 'Hey {{firstName}}! Glad you loved today’s service 💚 Tap below to leave us a 5-star shoutout on Google — it helps us grow!',
  },
  {
    value: 'detailed',
    label: 'Detailed',
    copy: 'Hi {{firstName}}, we’re collecting feedback for {{service}} completed on {{date}}. Tell us how we did — happy customers go straight to our Google page!',
  },
  {
    value: 'vernacular',
    label: 'Hindi',
    copy: 'Namaste {{firstName}}! Aapke visit ke liye dhanyavaad. 2 second mein Google par review dekar hamari madad karein 🙏',
  },
]

export const FeaturesSection = () => (
  <section id="features" className="py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Built for SMBs</p>
          <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">Everything you need to capture, route, and act on reviews</h2>
        </div>
        <p className="text-lg text-slate-600 lg:max-w-md">
          Automations, analytics, templates, team access — all bundled into an interface that any salon, clinic, or workshop can
          master on day one.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {featureGroups.map((group) => (
          <Card key={group.title} className="h-full border-slate-200/70 p-6">
            <h3 className="text-xl font-semibold text-midnight">{group.title}</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              {group.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50/70 p-6">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-600">
          <MessageCircle className="h-5 w-5 text-brand-500" />
          Ready-to-send WhatsApp templates
        </div>
        <Tabs defaultValue="formal" className="mt-6">
          <TabsList className="grid w-full grid-cols-2 gap-2 rounded-2xl bg-white p-1 sm:grid-cols-4">
            {templates.map((template) => (
              <TabsTrigger key={template.value} value={template.value} className="rounded-xl">
                {template.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {templates.map((template) => (
            <TabsContent key={template.value} value={template.value} className="mt-6">
              <Card className="border-none bg-white p-6 text-slate-700 shadow-soft">
                <p>{template.copy}</p>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  </section>
)

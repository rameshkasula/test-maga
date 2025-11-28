import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/data/site-content'

export const FaqSection = () => (
  <section id="faq" className="py-20">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold text-midnight sm:text-4xl">All your review automation questions answered</h2>
        <p className="mt-4 text-lg text-slate-600">
          Privacy, pricing, WhatsApp limits, Google compliance — we have you covered.
        </p>
      </div>
      <Accordion type="single" collapsible className="mt-12 space-y-4">
        {faqs.map((faq, idx) => (
          <AccordionItem key={faq.question} value={`faq-${idx}`} className="rounded-2xl border border-slate-200 px-4">
            <AccordionTrigger className="text-left text-lg font-semibold text-midnight">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-slate-600">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
)

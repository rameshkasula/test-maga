import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How does ReviewFlow work with WhatsApp?',
    answer:
      'ReviewFlow connects to the official WhatsApp Business API. When you add a customer, our system automatically sends them a personalized message asking about their experience. Based on their response, we either route them to leave a Google review or collect their feedback privately.',
  },
  {
    question: 'Is it against Google\'s policies to filter reviews?',
    answer:
      'ReviewFlow doesn\'t manipulate or fake reviews. We simply ask customers for feedback first. Happy customers are encouraged to share their experience on Google, while unhappy customers get a chance to provide feedback directly to you. This is completely compliant with Google\'s guidelines.',
  },
  {
    question: 'How much does WhatsApp messaging cost?',
    answer:
      'WhatsApp Business API charges per conversation (24-hour window). Prices vary by country, but in India, it\'s typically ₹0.50-1.00 per conversation. ReviewFlow passes through these costs without markup. Your monthly plan covers the software - messaging costs are separate.',
  },
  {
    question: 'Can I customize the messages sent to customers?',
    answer:
      'Absolutely! We provide 50+ pre-built templates in multiple languages (English, Hindi, Tamil, Telugu, Kannada, Malayalam). You can also create fully custom templates with personalization variables like customer name, service type, and more.',
  },
  {
    question: 'What if a customer gives negative feedback?',
    answer:
      'Negative feedback is stored privately in your dashboard - it never goes to Google. You can see the customer\'s name, rating, message, and contact them directly to resolve the issue. This protects your public rating while giving you valuable insights.',
  },
  {
    question: 'How do I add my customers to ReviewFlow?',
    answer:
      'Multiple ways: Upload a CSV/Excel file with customer data, manually add individual customers, integrate with your POS system, or use our quick-add feature to add customers via WhatsApp. Most businesses start with a CSV import and then add new customers as they come.',
  },
  {
    question: 'Can I schedule messages for specific times?',
    answer:
      'Yes! You can send messages instantly or schedule them for later. Many businesses schedule messages a few hours after a customer visit or the next morning. You can also set up recurring automation rules based on customer visits or purchases.',
  },
  {
    question: 'Is my customer data secure?',
    answer:
      'Security is our top priority. All data is encrypted in transit and at rest. We\'re GDPR compliant and never share or sell your customer information. You own your data, and you can export or delete it anytime.',
  },
  {
    question: 'What\'s included in the free trial?',
    answer:
      'The 14-day free trial includes full access to all features of your selected plan. No credit card required to start. At the end of the trial, you can choose to subscribe or your account will be paused (no data loss).',
  },
  {
    question: 'Can I use ReviewFlow for multiple locations?',
    answer:
      'Yes! The Pro plan supports multiple locations. Each location gets its own dashboard, analytics, and team members while you maintain a central overview. Perfect for restaurant chains, clinic networks, or franchise businesses.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold tracking-wide uppercase text-sm">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Everything you need to know about ReviewFlow. Can't find the answer you're looking for? 
            Reach out to our support team.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-primary/10 via-teal-500/5 to-primary/10 rounded-3xl p-8 lg:p-12 text-center"
        >
          <div className="max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-2xl gradient-primary mx-auto mb-6 flex items-center justify-center shadow-lg shadow-primary/25">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our support team is here to help. Reach out via WhatsApp or email, 
              and we'll get back to you within a few hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="whatsapp" size="lg">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </Button>
              <Button variant="outline" size="lg">
                Send Email
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

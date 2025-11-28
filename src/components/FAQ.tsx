import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const FAQ = () => {
  const faqs = [
    {
      question: "How does ReviewFlow integrate with WhatsApp?",
      answer: "ReviewFlow uses the official WhatsApp Business API to send automated messages to your customers. You don't need to use your personal WhatsApp account. We provide you with a dedicated business number that's fully automated and compliant with WhatsApp's policies."
    },
    {
      question: "Will my customers need to download any app?",
      answer: "No! That's the beauty of WhatsApp. Your customers receive messages directly in their existing WhatsApp app. They can respond with just one tap—no downloads, no registrations, no hassle."
    },
    {
      question: "How does the smart routing work?",
      answer: "When a customer receives your review request, they're first asked if their experience was positive or negative. If positive, they're directed to leave a Google review. If negative, their feedback is saved privately in your dashboard so you can address it internally without it affecting your public rating."
    },
    {
      question: "Do I have to pay for each WhatsApp message sent?",
      answer: "No additional charges! All WhatsApp messages are included in your monthly plan. Your plan includes a set number of review requests per month, and there are no extra per-message fees."
    },
    {
      question: "How long does it take to set up ReviewFlow?",
      answer: "Most businesses are up and running in less than 5 minutes! Simply sign up, connect your Google Business Profile, import your customer list (or start adding customers manually), customize your message template, and you're ready to start collecting reviews."
    },
    {
      question: "Can I customize the message templates?",
      answer: "Absolutely! You can use our pre-made templates or create your own. Customize the tone, language, and messaging to match your brand. We support multiple languages including English, Hindi, Tamil, Telugu, Kannada, and Malayalam."
    },
    {
      question: "Is my customer data secure and private?",
      answer: "Yes, 100%. We take data security very seriously. All customer information is encrypted and stored securely. We never share your data with third parties. We're fully compliant with data protection regulations and WhatsApp's privacy policies."
    },
    {
      question: "What if a customer doesn't respond to the WhatsApp message?",
      answer: "That's okay! You can set up automatic follow-up reminders if someone doesn't respond within a certain timeframe. The analytics dashboard shows you response rates and helps you optimize your approach."
    },
    {
      question: "Can I use ReviewFlow for multiple business locations?",
      answer: "Yes! Our Growth and Pro plans support multiple locations. Each location can have its own Google Business Profile integration, custom templates, and separate analytics."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes! We offer a 14-day free trial on all plans. No credit card required. You get full access to all features during the trial period so you can see how ReviewFlow works for your business."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We offer email support on all plans, with response times within 24 hours. Growth plan customers get priority support. Pro plan customers get 24/7 phone support and a dedicated account manager to help optimize your review strategy."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, absolutely. There are no long-term contracts or cancellation fees. You can cancel your subscription at any time from your dashboard, and you'll retain access until the end of your billing period."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Got Questions?
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about ReviewFlow
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border rounded-lg px-6 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        {/* Contact CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-12 max-w-2xl mx-auto border-2 border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Still Have Questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help. Get in touch and we'll answer all your questions.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}

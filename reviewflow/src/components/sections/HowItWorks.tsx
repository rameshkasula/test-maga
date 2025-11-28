import { motion } from 'framer-motion';
import {
  UserPlus,
  Send,
  GitBranch,
  ArrowRight,
  Star,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Add Your Customer',
    description:
      'Import customers via CSV, add manually, or integrate with your POS system. It takes seconds.',
    color: 'from-blue-500 to-cyan-500',
    features: ['CSV Import', 'Manual Entry', 'POS Integration'],
  },
  {
    number: '02',
    icon: Send,
    title: 'Send WhatsApp Request',
    description:
      'Automatically send personalized review requests via WhatsApp. Schedule after visits or instantly.',
    color: 'from-whatsapp to-emerald-400',
    features: ['Auto-scheduling', 'Custom Templates', 'Personalization'],
  },
  {
    number: '03',
    icon: GitBranch,
    title: 'Smart Routing',
    description:
      'Happy customers go to Google Reviews. Unhappy customers share feedback privately with you first.',
    color: 'from-primary to-teal-400',
    features: ['Sentiment Detection', 'Private Feedback', 'Public Reviews'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold tracking-wide uppercase text-sm">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            From Customer Visit to{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              5-Star Review
            </span>{' '}
            in 3 Steps
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            No technical skills needed. Start collecting more reviews in under 5 minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid lg:grid-cols-3 gap-8 lg:gap-6"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
            >
              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-border to-transparent z-0">
                  <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-border" />
                </div>
              )}

              {/* Card */}
              <div className="relative bg-card rounded-3xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl group-hover:-translate-y-2 z-10">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/25">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {step.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Visual Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 bg-gradient-to-br from-muted/50 to-background rounded-3xl p-8 lg:p-12 border border-border/50"
        >
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4">
            {/* Customer */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <span className="text-3xl">👤</span>
              </div>
              <span className="font-medium text-sm">Customer Visits</span>
            </div>

            <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

            {/* WhatsApp */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-whatsapp/10 flex items-center justify-center">
                <MessageCircle className="w-10 h-10 text-whatsapp" />
              </div>
              <span className="font-medium text-sm">WhatsApp Message</span>
            </div>

            <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />

            {/* Decision */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border-2 border-dashed border-primary/30">
                <span className="text-3xl">🤔</span>
              </div>
              <span className="font-medium text-sm">Customer Responds</span>
            </div>

            {/* Split */}
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
              <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90 lg:rotate-0" />
              <div className="flex flex-col gap-6">
                {/* Positive Path */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-google/10 flex items-center justify-center">
                    <Star className="w-8 h-8 text-google fill-google" />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                      <span>😊 Happy</span>
                      <ArrowRight className="w-4 h-4" />
                      <span>Google Review</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Public 5-star review</span>
                  </div>
                </div>

                {/* Negative Path */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-2xl">📝</span>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <span>😕 Unhappy</span>
                      <ArrowRight className="w-4 h-4" />
                      <span>Private Feedback</span>
                    </div>
                    <span className="text-xs text-muted-foreground">You address it privately</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <Button size="lg">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

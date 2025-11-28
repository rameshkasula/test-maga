import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses just getting started with reviews.',
    price: '999',
    period: '/month',
    features: [
      'Up to 100 review requests/month',
      'WhatsApp automation',
      'Smart review routing',
      'Basic analytics',
      '1 team member',
      'Email support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Growth',
    description: 'For growing businesses that want to maximize their reviews.',
    price: '2,499',
    period: '/month',
    features: [
      'Up to 500 review requests/month',
      'WhatsApp automation',
      'Smart review routing',
      'Advanced analytics',
      '5 team members',
      'Custom message templates',
      'Google Business integration',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Pro',
    description: 'For established businesses with high volume and multiple locations.',
    price: '5,999',
    period: '/month',
    features: [
      'Unlimited review requests',
      'WhatsApp automation',
      'Smart review routing',
      'Advanced analytics + exports',
      'Unlimited team members',
      'Custom message templates',
      'Google Business integration',
      'Multi-location support',
      'API access',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30">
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
            Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Simple,{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Affordable
            </span>{' '}
            Pricing
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Built for Indian small businesses. Start free, upgrade as you grow. 
            No hidden fees, cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid lg:grid-cols-3 gap-8 lg:gap-6 items-start"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={cn(
                'relative bg-card rounded-3xl p-8 border transition-all duration-500 hover:shadow-xl',
                plan.popular
                  ? 'border-primary shadow-xl shadow-primary/10 lg:-mt-4 lg:mb-4'
                  : 'border-border/50 hover:border-primary/30'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="gap-1 px-4 py-1.5 shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-medium text-muted-foreground">₹</span>
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  + GST
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className="w-full"
                size="lg"
                variant={plan.popular ? 'default' : 'outline'}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground">
            All plans include a{' '}
            <span className="text-foreground font-semibold">14-day free trial</span>.
            No credit card required.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Need a custom plan for your enterprise? <a href="#" className="text-primary hover:underline">Contact us</a>
          </p>
        </motion.div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-primary/5 via-teal-500/5 to-primary/5 rounded-2xl p-8 text-center"
        >
          <div className="text-3xl mb-3">🛡️</div>
          <h3 className="text-xl font-bold mb-2">30-Day Money-Back Guarantee</h3>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Not satisfied? Get a full refund within 30 days of your purchase. No questions asked.
            We're confident ReviewFlow will transform your review collection.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

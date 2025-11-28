import { motion } from 'framer-motion';
import {
  MessageSquareOff,
  TrendingDown,
  Clock,
  AlertTriangle,
  XCircle,
  ThumbsDown,
} from 'lucide-react';

const problems = [
  {
    icon: MessageSquareOff,
    title: 'Customers Don\'t Leave Reviews',
    description: 'Happy customers leave without sharing their experience. You\'re missing out on valuable social proof.',
    stat: '70%',
    statLabel: 'forget to review',
  },
  {
    icon: TrendingDown,
    title: 'Low Google Rating',
    description: 'Without positive reviews, your rating suffers. Potential customers choose competitors instead.',
    stat: '3.5★',
    statLabel: 'avg small business',
  },
  {
    icon: Clock,
    title: 'No Time to Follow Up',
    description: 'Running a business is hard enough. Manually asking each customer for reviews is impossible.',
    stat: '2hrs',
    statLabel: 'wasted daily',
  },
  {
    icon: AlertTriangle,
    title: 'Negative Reviews Go Public',
    description: 'Unhappy customers complain publicly before you can address their concerns privately.',
    stat: '1★',
    statLabel: 'review = 30 lost customers',
  },
  {
    icon: XCircle,
    title: 'Email & SMS Don\'t Work',
    description: 'Traditional review requests get ignored. Low open rates mean low response rates.',
    stat: '15%',
    statLabel: 'email open rate',
  },
  {
    icon: ThumbsDown,
    title: 'No Actionable Insights',
    description: 'You don\'t know why customers are unhappy or what\'s working well in your business.',
    stat: '0',
    statLabel: 'feedback collected',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Problem() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30">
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
            The Problem
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Local Businesses Struggle to Get{' '}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Google Reviews
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            You deliver amazing service, but your Google rating doesn't show it. 
            Without a system to collect reviews, you're losing customers to competitors with better online presence.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-6 border border-border/50 hover:border-destructive/30 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>

              {/* Stat */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-destructive">{problem.stat}</span>
                  <span className="text-sm text-muted-foreground">{problem.statLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-teal-50 border border-primary/20 rounded-full px-6 py-3">
            <span className="text-primary font-semibold">Good news:</span>
            <span className="text-foreground">There's a better way to collect reviews →</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

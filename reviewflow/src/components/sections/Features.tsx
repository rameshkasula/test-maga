import { motion } from 'framer-motion';
import {
  MessageCircle,
  GitBranch,
  Calendar,
  Inbox,
  BarChart3,
  Users,
  Globe,
  Upload,
  FileText,
  Languages,
  Zap,
  Shield,
} from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Review Automation',
    description:
      'Send personalized review requests automatically via WhatsApp. 98% open rate means more responses.',
    badge: 'Core Feature',
    color: 'from-whatsapp to-emerald-400',
  },
  {
    icon: GitBranch,
    title: 'Smart Review Routing',
    description:
      'Positive feedback → Google Review. Negative feedback → Private dashboard. Protect your rating.',
    badge: 'Smart AI',
    color: 'from-primary to-teal-400',
  },
  {
    icon: Calendar,
    title: 'Auto-Scheduling',
    description:
      'Schedule messages after visits, purchases, or appointments. Set it once, let it run forever.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Inbox,
    title: 'Customer Feedback Inbox',
    description:
      'All private feedback in one place. Customer name, rating, message, issue tags, and resolution status.',
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: BarChart3,
    title: 'Review Analytics Dashboard',
    description:
      'Track total reviews, sentiment trends, conversion rates, and employee performance. Data-driven growth.',
    badge: 'Analytics',
    color: 'from-orange-500 to-yellow-400',
  },
  {
    icon: Users,
    title: 'Multi-User Team Access',
    description:
      'Add managers, staff, and admins. Control permissions and track individual performance.',
    color: 'from-indigo-500 to-blue-400',
  },
  {
    icon: Globe,
    title: 'Google Business Integration',
    description:
      'Connect your Google Business Profile. Track reviews in real-time without leaving ReviewFlow.',
    color: 'from-google to-orange-400',
  },
  {
    icon: Upload,
    title: 'Easy Customer Import',
    description:
      'Upload via Excel/CSV, integrate with POS, add manually, or quick-add via WhatsApp. Your choice.',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    icon: FileText,
    title: 'Message Templates',
    description:
      'Choose from formal, friendly, short, or detailed templates. Or create your own custom flows.',
    color: 'from-pink-500 to-rose-400',
  },
  {
    icon: Languages,
    title: 'Multi-Language Support',
    description:
      'Connect with customers in English, Hindi, Tamil, Telugu, Kannada, and Malayalam.',
    badge: 'Regional',
    color: 'from-teal-500 to-cyan-400',
  },
  {
    icon: Zap,
    title: 'Instant Setup',
    description:
      'No technical skills needed. Connect your WhatsApp Business and start in under 5 minutes.',
    color: 'from-yellow-500 to-orange-400',
  },
  {
    icon: Shield,
    title: 'Privacy-First Design',
    description:
      'Your customer data is secure. GDPR compliant. We never share or sell your information.',
    color: 'from-slate-500 to-gray-400',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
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
            Features
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Grow Your Reviews
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Powerful features designed specifically for small and local businesses. 
            No complexity, just results.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Badge */}
              {feature.badge && (
                <div className="absolute -top-3 right-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {feature.badge}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid sm:grid-cols-3 gap-8 text-center"
        >
          {[
            { value: '50+', label: 'Message Templates' },
            { value: '6', label: 'Regional Languages' },
            { value: '24/7', label: 'Automation Running' },
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

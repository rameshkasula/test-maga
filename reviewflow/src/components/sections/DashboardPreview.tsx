import { motion } from 'framer-motion';
import {
  Star,
  TrendingUp,
  MessageSquare,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const metrics = [
  {
    label: 'Total Reviews',
    value: '1,284',
    change: '+23%',
    trend: 'up',
    icon: Star,
  },
  {
    label: 'Avg Rating',
    value: '4.8',
    change: '+0.3',
    trend: 'up',
    icon: TrendingUp,
  },
  {
    label: 'Response Rate',
    value: '78%',
    change: '+12%',
    trend: 'up',
    icon: MessageSquare,
  },
  {
    label: 'Customers Reached',
    value: '3,456',
    change: '+156',
    trend: 'up',
    icon: Users,
  },
];

const recentFeedback = [
  {
    name: 'Priya Sharma',
    rating: 5,
    message: 'Amazing service! Will definitely come back.',
    time: '2 min ago',
    routed: 'google',
  },
  {
    name: 'Rahul Verma',
    rating: 4,
    message: 'Good experience, slight delay in service.',
    time: '15 min ago',
    routed: 'google',
  },
  {
    name: 'Anjali Patel',
    rating: 2,
    message: 'Staff was rude, need improvement.',
    time: '1 hour ago',
    routed: 'private',
    status: 'pending',
  },
];

const scheduledMessages = [
  { customer: 'Vikram Singh', time: '2:00 PM', status: 'scheduled' },
  { customer: 'Meera Nair', time: '3:30 PM', status: 'scheduled' },
  { customer: 'Arjun Kumar', time: '5:00 PM', status: 'scheduled' },
];

export function DashboardPreview() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30 overflow-hidden">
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
            Dashboard Preview
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Your Reviews,{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              One Dashboard
            </span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Track reviews, manage feedback, and grow your reputation from a single, 
            intuitive dashboard designed for busy business owners.
          </p>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Browser Frame */}
          <div className="bg-gray-900 rounded-2xl lg:rounded-3xl p-2 lg:p-3 shadow-2xl">
            {/* Browser Header */}
            <div className="flex items-center gap-2 px-4 py-2 lg:py-3 bg-gray-800 rounded-t-xl lg:rounded-t-2xl">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-700 rounded-lg px-4 py-1.5 text-gray-400 text-xs lg:text-sm max-w-md mx-auto">
                  app.reviewflow.io/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="bg-gray-50 rounded-b-xl lg:rounded-b-2xl p-4 lg:p-8">
              {/* Dashboard Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900">
                    Welcome back, Glow Salon! ✨
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Here's what's happening with your reviews today.
                  </p>
                </div>
                <Button size="sm" className="self-start sm:self-auto">
                  Send Review Request
                </Button>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                    className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <metric.icon className="w-5 h-5 text-gray-400" />
                      <span
                        className={`flex items-center text-xs font-medium ${
                          metric.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                        }`}
                      >
                        {metric.change}
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="w-3 h-3 ml-0.5" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3 ml-0.5" />
                        )}
                      </span>
                    </div>
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{metric.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Two Column Layout */}
              <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
                {/* Recent Feedback */}
                <div className="lg:col-span-2 bg-white rounded-xl p-4 lg:p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Recent Feedback</h4>
                    <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
                      View All
                    </span>
                  </div>
                  <div className="space-y-3">
                    {recentFeedback.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index, duration: 0.4 }}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-teal-200 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-semibold text-primary">
                            {item.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm text-gray-900 truncate">
                              {item.name}
                            </span>
                            <span className="text-xs text-gray-400 flex-shrink-0">
                              {item.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 my-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < item.rating
                                    ? 'fill-google text-google'
                                    : 'fill-gray-200 text-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 truncate">{item.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            {item.routed === 'google' ? (
                              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-xs rounded-full font-medium">
                                → Google Review
                              </span>
                            ) : (
                              <>
                                <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs rounded-full font-medium">
                                  Private Feedback
                                </span>
                                {item.status === 'pending' && (
                                  <span className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded-full font-medium">
                                    Needs Attention
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Scheduled Messages */}
                <div className="bg-white rounded-xl p-4 lg:p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Scheduled Today</h4>
                    <Calendar className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="space-y-3">
                    {scheduledMessages.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index, duration: 0.4 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <Clock className="w-4 h-4 text-primary" />
                        <div className="flex-1">
                          <span className="font-medium text-sm text-gray-900">
                            {item.customer}
                          </span>
                          <div className="text-xs text-gray-500">{item.time}</div>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      </motion.div>
                    ))}
                  </div>
                  <button className="w-full mt-4 py-2 border border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary hover:text-primary transition-colors">
                    + Schedule New
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -z-10 -bottom-20 -left-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}

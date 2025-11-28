import { motion } from 'framer-motion';
import {
  Star,
  MessageCircle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const floatingReviews = [
  { rating: 5, name: 'Priya S.', delay: 0 },
  { rating: 5, name: 'Rahul M.', delay: 0.2 },
  { rating: 5, name: 'Anjali K.', delay: 0.4 },
];

const stats = [
  { value: '98%', label: 'Open Rate' },
  { value: '5x', label: 'More Reviews' },
  { value: '5 min', label: 'Setup Time' },
];

export function Hero() {
  return (
    <section className="relative min-h-screen pt-24 lg:pt-32 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-glow opacity-50" />

      {/* Floating decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute top-32 left-[10%] hidden lg:block"
      >
        <div className="w-16 h-16 rounded-2xl bg-whatsapp/10 backdrop-blur-sm border border-whatsapp/20 flex items-center justify-center animate-float">
          <MessageCircle className="w-8 h-8 text-whatsapp" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 1 }}
        className="absolute top-48 right-[15%] hidden lg:block"
      >
        <div className="w-14 h-14 rounded-2xl bg-google/10 backdrop-blur-sm border border-google/20 flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
          <Star className="w-7 h-7 text-google fill-google" />
        </div>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Badge variant="whatsapp" className="mb-6 gap-2">
                <Sparkles className="w-3 h-3" />
                <span>WhatsApp-Powered Review Automation</span>
              </Badge>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">
              Get{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-clip-text text-transparent">
                5x More
              </span>{' '}
              Google Reviews with WhatsApp
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Turn happy customers into 5-star reviews automatically. Send personalized review requests via WhatsApp and watch your Google rating soar.
            </p>

            {/* Trust Points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              {[
                'No credit card required',
                'Setup in 5 minutes',
                'Cancel anytime',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" className="group">
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-12 grid grid-cols-3 gap-8"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Phone Mockup */}
            <div className="relative mx-auto w-[320px]">
              {/* Phone Frame */}
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl" />
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* WhatsApp Header */}
                  <div className="bg-whatsapp px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">ReviewFlow</div>
                      <div className="text-white/70 text-xs">Business Account</div>
                    </div>
                  </div>

                  {/* Chat Content */}
                  <div className="h-[400px] bg-[#ECE5DD] p-4 space-y-3">
                    {/* Message Bubble */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                      className="bg-white rounded-2xl rounded-tl-sm p-3 max-w-[85%] shadow-sm"
                    >
                      <p className="text-sm text-gray-800">
                        Hi Priya! 👋 Thank you for visiting Glow Salon today!
                      </p>
                      <p className="text-sm text-gray-800 mt-2">
                        How was your experience? We'd love to hear from you! ⭐
                      </p>
                      <div className="text-[10px] text-gray-400 text-right mt-1">10:30 AM</div>
                    </motion.div>

                    {/* Rating Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.5 }}
                      className="flex gap-2 justify-center"
                    >
                      <button className="px-4 py-2 bg-emerald-500 text-white text-sm rounded-full font-medium shadow-lg">
                        😊 Loved it!
                      </button>
                      <button className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-full font-medium">
                        😐 It was okay
                      </button>
                    </motion.div>

                    {/* Response */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2, duration: 0.5 }}
                      className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm p-3 max-w-[85%] ml-auto shadow-sm"
                    >
                      <p className="text-sm text-gray-800">😊 Loved it!</p>
                      <div className="text-[10px] text-gray-400 text-right mt-1">10:31 AM ✓✓</div>
                    </motion.div>

                    {/* Google Review Link */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.4, duration: 0.5 }}
                      className="bg-white rounded-2xl rounded-tl-sm p-3 max-w-[85%] shadow-sm"
                    >
                      <p className="text-sm text-gray-800">
                        That's wonderful to hear! 🎉
                      </p>
                      <p className="text-sm text-gray-800 mt-2">
                        Would you mind leaving us a quick Google review? It really helps! 🙏
                      </p>
                      <a className="mt-2 flex items-center gap-2 text-sm text-blue-600 font-medium">
                        <Star className="w-4 h-4 fill-google text-google" />
                        Leave a Review →
                      </a>
                      <div className="text-[10px] text-gray-400 text-right mt-1">10:31 AM</div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Floating Review Cards */}
              {floatingReviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, x: index % 2 === 0 ? -40 : 40 }}
                  animate={{ opacity: 1, y: 0, x: index % 2 === 0 ? -60 : 60 }}
                  transition={{ delay: 1.6 + review.delay, duration: 0.5 }}
                  className={`absolute ${
                    index === 0
                      ? 'top-20 -left-16'
                      : index === 1
                      ? 'top-48 -right-12'
                      : 'bottom-32 -left-12'
                  } bg-white rounded-xl p-3 shadow-xl border border-border/50`}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-google text-google" />
                      ))}
                    </div>
                    <span className="text-xs font-medium">{review.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

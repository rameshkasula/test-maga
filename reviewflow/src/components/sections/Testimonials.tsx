import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Priya Mehta',
    role: 'Owner, Smile Dental Clinic',
    location: 'Mumbai',
    image: '👩‍⚕️',
    rating: 5,
    review:
      "ReviewFlow transformed our online presence. We went from 3.8 to 4.7 stars on Google in just 2 months. The WhatsApp automation is genius - patients actually respond!",
    metric: '4.7★',
    metricLabel: 'Google Rating',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Manager, Spice Kitchen Restaurant',
    location: 'Bangalore',
    image: '👨‍🍳',
    rating: 5,
    review:
      "We were struggling to get customers to leave reviews. With ReviewFlow, we collected 200+ reviews in 3 months. Best investment we made for our restaurant.",
    metric: '200+',
    metricLabel: 'Reviews in 3 months',
  },
  {
    name: 'Anjali Sharma',
    role: 'Founder, Glow Beauty Salon',
    location: 'Delhi',
    image: '💇‍♀️',
    rating: 5,
    review:
      "The smart routing feature is brilliant. Unhappy customers give us feedback privately, and happy ones leave Google reviews. Our rating improved without any negative public reviews.",
    metric: '0',
    metricLabel: 'Negative public reviews',
  },
  {
    name: 'Vikram Singh',
    role: 'Owner, AutoCare Workshop',
    location: 'Pune',
    image: '🔧',
    rating: 5,
    review:
      "As a car service center, getting reviews was always hard. ReviewFlow made it effortless. The Hindi template option helped us connect better with local customers.",
    metric: '78%',
    metricLabel: 'Response rate',
  },
  {
    name: 'Meera Nair',
    role: 'Proprietor, Kerala Ayurveda Spa',
    location: 'Kochi',
    image: '🧘‍♀️',
    rating: 5,
    review:
      "The analytics dashboard gives us insights we never had before. We can now see which services get the best reviews and which need improvement.",
    metric: '5x',
    metricLabel: 'More reviews',
  },
  {
    name: 'Arjun Reddy',
    role: 'CEO, HomeFix Services',
    location: 'Hyderabad',
    image: '🏠',
    rating: 5,
    review:
      "Managing reviews for our home services team was chaos. ReviewFlow organized everything. Now we track each technician's performance through customer feedback.",
    metric: '12',
    metricLabel: 'Team members tracked',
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

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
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
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Loved by{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Local Businesses
            </span>{' '}
            Across India
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            See how ReviewFlow is helping salons, restaurants, clinics, and more 
            grow their Google reviews and reputation.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-google text-google" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-foreground/80 leading-relaxed mb-6">
                "{testimonial.review}"
              </p>

              {/* Metric */}
              <div className="mb-6 p-3 bg-primary/5 rounded-xl inline-block">
                <span className="text-2xl font-bold text-primary">{testimonial.metric}</span>
                <span className="text-sm text-muted-foreground ml-2">
                  {testimonial.metricLabel}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-teal-200 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-foreground">500+</div>
            <div className="text-sm text-muted-foreground">Happy Businesses</div>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-foreground">50,000+</div>
            <div className="text-sm text-muted-foreground">Reviews Collected</div>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-foreground">4.9★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="w-px h-12 bg-border hidden sm:block" />
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-foreground">25+</div>
            <div className="text-sm text-muted-foreground">Cities in India</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

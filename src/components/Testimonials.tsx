import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      business: "Radiant Beauty Salon",
      location: "Mumbai",
      image: "PS",
      rating: 5,
      text: "ReviewFlow transformed how we collect reviews. We went from 12 reviews to 89 in just 3 months! Our WhatsApp customers love how easy it is.",
      stats: "+650% reviews"
    },
    {
      name: "Dr. Rajesh Kumar",
      business: "SmileCare Dental Clinic",
      location: "Bangalore",
      image: "RK",
      rating: 5,
      text: "The smart routing feature is a game-changer. We can address negative feedback privately before it affects our public rating. Our Google rating improved from 3.8 to 4.7!",
      stats: "4.7★ rating"
    },
    {
      name: "Amit Patel",
      business: "Taste of India Restaurant",
      location: "Delhi",
      image: "AP",
      rating: 5,
      text: "Setup was incredibly simple. Within 5 minutes, we were sending review requests. The analytics help us understand what customers love and what needs improvement.",
      stats: "5 min setup"
    },
    {
      name: "Meera Reddy",
      business: "FitZone Gym",
      location: "Hyderabad",
      image: "MR",
      rating: 5,
      text: "We love the automation! Our members receive requests right after their workout. The response rate is amazing - much better than email ever was.",
      stats: "98% open rate"
    },
    {
      name: "Suresh Gupta",
      business: "QuickFix Car Service",
      location: "Pune",
      image: "SG",
      rating: 5,
      text: "ReviewFlow helped us build trust with new customers. More reviews mean more business. It's the best investment we've made for our shop this year.",
      stats: "+40% customers"
    },
    {
      name: "Kavita Nair",
      business: "Little Paws Pet Clinic",
      location: "Chennai",
      image: "KN",
      rating: 5,
      text: "Our pet parents appreciate the personalized messages. The multi-language support in Tamil helps us connect better with local customers. Highly recommend!",
      stats: "Tamil support"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Customer Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Loved by Small Business Owners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how ReviewFlow is helping local businesses grow their reputation and revenue
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5 text-blue-600" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* Stats Badge */}
                <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {testimonial.stats}
                </div>
                
                {/* Customer Info */}
                <div className="flex items-center gap-3 pt-4 border-t">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.business}</div>
                    <div className="text-xs text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Bottom Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-sm text-gray-600">Active Businesses</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">25K+</div>
            <div className="text-sm text-gray-600">Reviews Collected</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">4.9★</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  )
}

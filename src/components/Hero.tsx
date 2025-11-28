import { Button } from "@/components/ui/button"
import { MessageCircle, Star, TrendingUp } from "lucide-react"

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              WhatsApp-Powered Review Automation
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Get 5x More Google Reviews with{" "}
              <span className="text-blue-600">WhatsApp Automation</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Turn happy customers into 5-star reviews automatically. ReviewFlow helps local businesses collect more positive reviews, improve reputation, and boost visibility — all through WhatsApp.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button size="lg" className="text-lg px-8 py-6 h-auto">
                Start Free Trial
                <TrendingUp className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto">
                Watch Demo
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Open Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">5x</div>
                <div className="text-sm text-gray-600">More Reviews</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">5min</div>
                <div className="text-sm text-gray-600">Setup Time</div>
              </div>
            </div>
          </div>
          
          {/* Right Image/Illustration */}
          <div className="flex-1 relative">
            <div className="relative bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl p-8 shadow-2xl">
              {/* Phone Mockup */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">ReviewFlow</div>
                    <div className="text-xs text-green-600">Online</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4 max-w-[85%]">
                    <p className="text-sm">Hi! We're glad you visited us. How was your experience? 😊</p>
                  </div>
                  
                  <div className="flex gap-2 justify-end">
                    <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none p-4 max-w-[85%]">
                      <p className="text-sm">It was amazing! ⭐</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4 max-w-[85%]">
                    <p className="text-sm">Great! Would you mind sharing your experience on Google? 🙏</p>
                    <div className="mt-3 bg-white border-2 border-blue-600 rounded-lg p-3 flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-medium text-blue-600">Leave a Google Review</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <div>
                    <div className="text-2xl font-bold">4.8</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                <div className="text-2xl font-bold text-green-600">+127</div>
                <div className="text-xs text-gray-600">New Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-green-200 rounded-full blur-3xl opacity-50"></div>
    </section>
  )
}

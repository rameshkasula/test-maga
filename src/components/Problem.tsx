import { AlertCircle, ThumbsDown, Clock, BarChart3 } from "lucide-react"

export const Problem = () => {
  const problems = [
    {
      icon: ThumbsDown,
      title: "Not Enough Positive Reviews",
      description: "Happy customers don't leave reviews unless asked, leaving your rating lower than it should be."
    },
    {
      icon: AlertCircle,
      title: "Negative Reviews Hurt Your Rating",
      description: "One bad review can damage your reputation, and there's no way to filter unhappy customers before they post publicly."
    },
    {
      icon: Clock,
      title: "No Time to Follow Up",
      description: "Manually messaging customers after every visit is time-consuming and often forgotten."
    },
    {
      icon: BarChart3,
      title: "No Insights or Analytics",
      description: "You have no way to track customer satisfaction, identify issues, or measure review performance over time."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Local Businesses Struggle to Get Reviews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Without a systematic approach, collecting reviews is frustrating and ineffective. Here's why:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-gray-600">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Stats Bar */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">72%</div>
              <div className="text-sm opacity-90">of customers never leave reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">88%</div>
              <div className="text-sm opacity-90">trust online reviews as much as personal recommendations</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">3.3x</div>
              <div className="text-sm opacity-90">more revenue for businesses with positive reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

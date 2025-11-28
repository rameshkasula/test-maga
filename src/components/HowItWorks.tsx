import { UserPlus, MessageSquare, GitBranch } from "lucide-react"

export const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      number: "01",
      title: "Add Your Customer",
      description: "Import customers from Excel, your POS system, or add them manually after each visit. It takes just seconds.",
      color: "blue"
    },
    {
      icon: MessageSquare,
      number: "02",
      title: "Send WhatsApp Review Request",
      description: "ReviewFlow automatically sends a friendly WhatsApp message asking about their experience. 98% open rate guaranteed.",
      color: "green"
    },
    {
      icon: GitBranch,
      number: "03",
      title: "Route Feedback Automatically",
      description: "Happy customers are directed to Google Reviews. Unhappy customers leave private feedback you can act on.",
      color: "purple"
    }
  ]

  const colorClasses = {
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-600",
      border: "border-blue-600"
    },
    green: {
      bg: "bg-green-100",
      text: "text-green-600",
      border: "border-green-600"
    },
    purple: {
      bg: "bg-purple-100",
      text: "text-purple-600",
      border: "border-purple-600"
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Simple Process
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How ReviewFlow Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to transform your review collection process
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative">
          {/* Connection Lines (desktop only) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 opacity-20" 
               style={{ width: 'calc(100% - 8rem)', left: '4rem' }}></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-100">
                {/* Step Number */}
                <div className={`absolute -top-4 -left-4 w-12 h-12 ${colorClasses[step.color as keyof typeof colorClasses].bg} rounded-full flex items-center justify-center border-4 border-white shadow-md`}>
                  <span className={`text-lg font-bold ${colorClasses[step.color as keyof typeof colorClasses].text}`}>
                    {step.number}
                  </span>
                </div>
                
                {/* Icon */}
                <div className={`w-16 h-16 ${colorClasses[step.color as keyof typeof colorClasses].bg} rounded-xl flex items-center justify-center mb-6 mt-4`}>
                  <step.icon className={`w-8 h-8 ${colorClasses[step.color as keyof typeof colorClasses].text}`} />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-700 mb-6">
            <span className="font-semibold">That's it!</span> Start collecting reviews in less than 5 minutes.
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  )
}

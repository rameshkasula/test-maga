import { Check, Zap, TrendingUp, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { useStore } from "@/store/useStore"

export const Pricing = () => {
  const { setSelectedPlan } = useStore()

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "₹999",
      period: "/month",
      description: "Perfect for small businesses just getting started",
      features: [
        "Up to 100 review requests/month",
        "WhatsApp automation",
        "Smart review routing",
        "Basic analytics dashboard",
        "Email support",
        "1 business location",
        "Custom message templates"
      ],
      cta: "Start Free Trial",
      popular: false,
      color: "blue"
    },
    {
      name: "Growth",
      icon: TrendingUp,
      price: "₹2,499",
      period: "/month",
      description: "For growing businesses serious about reviews",
      features: [
        "Up to 500 review requests/month",
        "Everything in Starter, plus:",
        "Advanced analytics & insights",
        "Multi-language support",
        "Google Business Integration",
        "Priority email support",
        "Up to 3 business locations",
        "Team collaboration (3 users)",
        "Custom branding"
      ],
      cta: "Start Free Trial",
      popular: true,
      color: "green"
    },
    {
      name: "Pro",
      icon: Crown,
      price: "₹4,999",
      period: "/month",
      description: "For established businesses with multiple locations",
      features: [
        "Unlimited review requests",
        "Everything in Growth, plus:",
        "Dedicated account manager",
        "API access",
        "White-label solution",
        "Advanced reporting & exports",
        "24/7 phone support",
        "Unlimited locations",
        "Unlimited team members",
        "Custom integrations",
        "Priority feature requests"
      ],
      cta: "Contact Sales",
      popular: false,
      color: "purple"
    }
  ]

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName)
    console.log(`Selected plan: ${planName}`)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Simple Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose the Perfect Plan for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            No hidden fees. Cancel anytime. 14-day free trial on all plans.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative ${plan.popular ? 'border-2 border-green-500 shadow-xl scale-105' : 'border-2'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                  plan.color === 'blue' ? 'bg-blue-100' :
                  plan.color === 'green' ? 'bg-green-100' :
                  'bg-purple-100'
                }`}>
                  <plan.icon className={`w-8 h-8 ${
                    plan.color === 'blue' ? 'text-blue-600' :
                    plan.color === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  }`} />
                </div>
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-gray-600">
                  {plan.description}
                </CardDescription>
                
                <div className="mt-6">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        plan.color === 'blue' ? 'text-blue-600' :
                        plan.color === 'green' ? 'text-green-600' :
                        'text-purple-600'
                      }`} />
                      <span className={`text-sm ${feature.includes('Everything') ? 'font-semibold' : ''}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  className="w-full"
                  size="lg"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan.name)}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {/* Money Back Guarantee */}
        <div className="mt-16 text-center max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            14-Day Money-Back Guarantee
          </h3>
          <p className="text-gray-600">
            Try ReviewFlow risk-free. If you're not completely satisfied within 14 days, we'll refund your money—no questions asked.
          </p>
        </div>
      </div>
    </section>
  )
}

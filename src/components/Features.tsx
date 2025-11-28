import { 
  MessageCircle, 
  GitBranch, 
  Clock, 
  Inbox, 
  BarChart3, 
  Users, 
  MapPin, 
  Upload, 
  FileText, 
  Globe 
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export const Features = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "WhatsApp Review Automation",
      description: "Send customers personalized review requests automatically with the highest engagement rate."
    },
    {
      icon: GitBranch,
      title: "Smart Review Routing",
      description: "Positive feedback goes to Google. Negative feedback stays private in your dashboard."
    },
    {
      icon: Clock,
      title: "Auto-Scheduling",
      description: "Send messages instantly or schedule after visits, purchases, appointments, or service completion."
    },
    {
      icon: Inbox,
      title: "Customer Feedback Inbox",
      description: "All non-public feedback stored privately with customer details, ratings, and issue tracking."
    },
    {
      icon: BarChart3,
      title: "Review Analytics Dashboard",
      description: "Track total reviews, trends, weekly/monthly breakdowns, and conversion rates in real-time."
    },
    {
      icon: Users,
      title: "Multi-User Business Profile",
      description: "Add managers, staff, and admins with role-based access to manage your review process."
    },
    {
      icon: MapPin,
      title: "Google Business Integration",
      description: "Connect your Google Business Profile and track all your reviews in one place."
    },
    {
      icon: Upload,
      title: "Customer Import & CRM",
      description: "Upload customers via Excel/CSV, integrate with your POS, or add manually with ease."
    },
    {
      icon: FileText,
      title: "Custom Message Templates",
      description: "Choose from formal, friendly, short, or detailed templates, or create your own."
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Communicate in English, Hindi, Tamil, Telugu, Kannada, Malayalam and more."
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Powerful Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Grow Your Reputation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ReviewFlow is packed with features designed specifically for small and local businesses
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-shadow border-2 hover:border-blue-200"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 max-w-4xl mx-auto text-white">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Transform Your Review Process?
          </h3>
          <p className="text-lg opacity-90 mb-8">
            Join hundreds of local businesses already using ReviewFlow
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </section>
  )
}

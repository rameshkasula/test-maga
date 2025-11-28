import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface CTAProps {
  title: string
  description: string
  primaryButtonText?: string
  secondaryButtonText?: string
  onPrimaryClick?: () => void
  onSecondaryClick?: () => void
  className?: string
}

export const CTA = ({
  title,
  description,
  primaryButtonText = "Get Started",
  secondaryButtonText,
  onPrimaryClick,
  onSecondaryClick,
  className = "",
}: CTAProps) => {
  return (
    <section className={`py-20 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">{description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 h-auto"
              onClick={onPrimaryClick}
            >
              {primaryButtonText}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            {secondaryButtonText && (
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 h-auto bg-transparent text-white border-white hover:bg-white/10"
                onClick={onSecondaryClick}
              >
                {secondaryButtonText}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

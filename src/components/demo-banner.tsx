import { Button } from '@/components/ui/button'
import { useReviewFlowStore } from '@/store/use-reviewflow-store'
import { MessageCircle } from 'lucide-react'

export const DemoBanner = () => {
  const { showDemo, toggleDemo } = useReviewFlowStore()

  if (!showDemo) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-brand-100 p-2 text-brand-600">
          <MessageCircle className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-midnight">Live WhatsApp demo</p>
          <p className="text-sm text-slate-600">
            We’ll send a sample review journey to your WhatsApp number within 1 minute.
          </p>
          <div className="flex gap-2 pt-1">
            <Button size="sm" className="flex-1 bg-brand-500 text-white hover:bg-brand-600">
              Share number
            </Button>
            <Button size="sm" variant="ghost" onClick={() => toggleDemo(false)}>
              Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

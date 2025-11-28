import { create } from 'zustand'
import { languages } from '@/data/site-content'

export type Language = (typeof languages)[number]
export type PlanName = 'Starter' | 'Growth' | 'Pro'

interface ReviewFlowState {
  selectedPlan: PlanName
  selectedLanguage: Language
  showDemo: boolean
  setPlan: (plan: PlanName) => void
  setLanguage: (language: Language) => void
  toggleDemo: (value?: boolean) => void
}

export const useReviewFlowStore = create<ReviewFlowState>((set) => ({
  selectedPlan: 'Growth',
  selectedLanguage: 'English',
  showDemo: false,
  setPlan: (plan) => set({ selectedPlan: plan }),
  setLanguage: (selectedLanguage) => set({ selectedLanguage }),
  toggleDemo: (value) =>
    set((state) => ({
      showDemo: typeof value === 'boolean' ? value : !state.showDemo,
    })),
}))

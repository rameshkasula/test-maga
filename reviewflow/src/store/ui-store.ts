import { create } from 'zustand'

type PricingCycle = 'monthly' | 'yearly'

export type LanguageOption =
  | 'English'
  | 'Hindi'
  | 'Tamil'
  | 'Telugu'
  | 'Kannada'
  | 'Malayalam'

type UIState = {
  pricingCycle: PricingCycle
  selectedLanguage: LanguageOption
  setPricingCycle: (cycle: PricingCycle) => void
  setLanguage: (language: LanguageOption) => void
}

export const useUIStore = create<UIState>((set) => ({
  pricingCycle: 'monthly',
  selectedLanguage: 'English',
  setPricingCycle: (cycle) => set({ pricingCycle: cycle }),
  setLanguage: (language) => set({ selectedLanguage: language }),
}))

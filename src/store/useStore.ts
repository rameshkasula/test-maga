import { create } from 'zustand'

interface AppState {
  selectedPlan: string | null
  setSelectedPlan: (plan: string) => void
  isModalOpen: boolean
  setIsModalOpen: (isOpen: boolean) => void
}

export const useStore = create<AppState>((set) => ({
  selectedPlan: null,
  setSelectedPlan: (plan) => set({ selectedPlan: plan }),
  isModalOpen: false,
  setIsModalOpen: (isOpen) => set({ isModalOpen: isOpen }),
}))

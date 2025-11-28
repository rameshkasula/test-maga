import { create } from 'zustand';

interface AppState {
  isMobileMenuOpen: boolean;
  activeSection: string;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setActiveSection: (section: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isMobileMenuOpen: false,
  activeSection: 'hero',
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setActiveSection: (section) => set({ activeSection: section }),
}));

import { create } from 'zustand'
import { PAGE, type Page } from '../types'

interface NavigationState {
  currentPage: Page
  previousPage: Page | null
  navigate: (page: Page) => void
}

export const useNavigationStore = create<NavigationState>((set) => ({
  currentPage: PAGE.HOME,
  previousPage: null,
  navigate: (page) => set((state) => ({
    previousPage: state.currentPage,
    currentPage: page
  }))
}))

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type SongWithLyrics } from '../types'

interface HistoryState {
  history: SongWithLyrics[]
  addHistoryElement: (newElement: SongWithLyrics) => void
  clearHistory: () => void
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      history: [],
      addHistoryElement: (newElement) => set((state) => {
        const exists = state.history.find(h => h.id === newElement.id)
        if (exists !== undefined) return state

        const newHistory = [newElement, ...state.history].slice(0, 10)

        if (newHistory.length > 5) {
          const fifth = {
            ...newHistory[4],
            lyrics: {
              ...newHistory[4].lyrics,
              lines: newHistory[4].lyrics.lines.slice(0, -1)
            }
          }
          newHistory[4] = fifth
        }

        return { history: newHistory }
      }),
      clearHistory: () => set({ history: [] })
    }),
    {
      name: 'SongsLyricsHistory'
    }
  )
)

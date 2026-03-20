import { create } from 'zustand'
import { type Track } from '../types'

interface PlayerState {
  selectedSong: Track
  currentTab: globalThis.Browser.tabs.Tab | null
  isPlaying: boolean
  isShuffle: boolean
  repeatMode: 'none' | 'one' | 'all'
  setSelectedSong: (song: Track) => void
  setCurrentTab: (tab: globalThis.Browser.tabs.Tab | null) => void
  setIsPlaying: (playing: boolean) => void
  setIsShuffle: (shuffle: boolean) => void
  setRepeatMode: (mode: 'none' | 'one' | 'all') => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  selectedSong: { title: '', artist: '', image: '' },
  currentTab: null,
  isPlaying: false,
  isShuffle: false,
  repeatMode: 'none',
  setSelectedSong: (song) => set({ selectedSong: song }),
  setCurrentTab: (tab) => set({ currentTab: tab }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setIsShuffle: (shuffle) => set({ isShuffle: shuffle }),
  setRepeatMode: (mode) => set({ repeatMode: mode })
}))

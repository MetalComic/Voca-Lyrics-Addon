import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SettingsState } from './types'
import { SETTINGS_DEFAULTS } from './defaults'

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: SETTINGS_DEFAULTS.theme,
      autoScroll: SETTINGS_DEFAULTS.autoScroll,
      fontSize: SETTINGS_DEFAULTS.fontSize,
      showAlbumArt: SETTINGS_DEFAULTS.showAlbumArt,
      language: SETTINGS_DEFAULTS.language,
      lyricsAlignment: SETTINGS_DEFAULTS.lyricsAlignment,
      lyricsBlur: SETTINGS_DEFAULTS.lyricsBlur,
      lyricsAnimation: SETTINGS_DEFAULTS.lyricsAnimation,
      accentTheme: SETTINGS_DEFAULTS.accentTheme,
      lyricsBackground: SETTINGS_DEFAULTS.lyricsBackground,
      lyricsFontSize: SETTINGS_DEFAULTS.lyricsFontSize,
      lyricsSynced: SETTINGS_DEFAULTS.lyricsSynced,
      setTheme: (theme) => {
        set({ theme })
        if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      },
      toggleAutoScroll: () => set((state) => ({ autoScroll: !state.autoScroll })),
      setFontSize: (fontSize) => set({ fontSize }),
      toggleShowAlbumArt: () => set((state) => ({ showAlbumArt: !state.showAlbumArt })),
      setLanguage: (language) => set({ language }),
      setLyricsAlignment: (lyricsAlignment) => set({ lyricsAlignment }),
      toggleLyricsBlur: () => set((state) => ({ lyricsBlur: !state.lyricsBlur })),
      toggleLyricsAnimation: () => set((state) => ({ lyricsAnimation: !state.lyricsAnimation })),
      setAccentTheme: (accentTheme) => {
        set({ accentTheme })
        document.documentElement.setAttribute('data-accent', accentTheme)
      },
      setLyricsBackground: (lyricsBackground) => set({ lyricsBackground }),
      setLyricsFontSize: (lyricsFontSize) => set({ lyricsFontSize }),
      toggleLyricsSynced: () => set((state) => ({ lyricsSynced: !state.lyricsSynced }))
    }),
    {
      name: 'voca-lyrics-settings'
    }
  )
)

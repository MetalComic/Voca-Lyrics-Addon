export type Theme = 'light' | 'dark' | 'system'
export type FontSize = 'small' | 'medium' | 'large'
export type LyricsAlignment = 'left' | 'center' | 'right'
export type AccentTheme = 'classic' | 'orange' | 'vibrant' | 'voca'
export type LyricsBackground = 'simple' | 'album-art' | 'animated-gradient' | 'animated-mesh'
export type LyricsFontSize = 'small' | 'medium' | 'large' | 'huge'

export interface SettingsState {
  theme: Theme
  autoScroll: boolean
  fontSize: FontSize
  showAlbumArt: boolean
  language: 'es' | 'en'
  lyricsAlignment: LyricsAlignment
  lyricsBlur: boolean
  lyricsAnimation: boolean
  accentTheme: AccentTheme
  lyricsBackground: LyricsBackground
  lyricsFontSize: LyricsFontSize
  lyricsSynced: boolean
  setTheme: (theme: Theme) => void
  toggleAutoScroll: () => void
  setFontSize: (size: FontSize) => void
  toggleShowAlbumArt: () => void
  setLanguage: (lang: 'es' | 'en') => void
  setLyricsAlignment: (alignment: LyricsAlignment) => void
  toggleLyricsBlur: () => void
  toggleLyricsAnimation: () => void
  setAccentTheme: (accent: AccentTheme) => void
  setLyricsBackground: (bg: LyricsBackground) => void
  setLyricsFontSize: (size: LyricsFontSize) => void
  toggleLyricsSynced: () => void
}

export const PAGE = {
  HOME: 'home',
  HISTORY: 'history',
  SETTINGS: 'settings',
  LYRICS: 'lyrics'
} as const

export type Page = typeof PAGE[keyof typeof PAGE]

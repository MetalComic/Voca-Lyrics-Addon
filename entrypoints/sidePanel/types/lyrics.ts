/* eslint-disable @typescript-eslint/consistent-type-definitions */
export type LyricsApiResponse = {
  lyrics: string
  seconds: number
}

export type LyricsLine = {
  text: string
  timeInSeconds: number
}

export type LyricsData = {
  lines: LyricsLine[]
  isSynced: boolean
}

export type ImageSize = {
  small?: string | null
  medium?: string | null
  big?: string | null
  xl?: string | null
}

export type SongWithLyrics = {
  id?: string
  title: string
  artist: string
  image?: ImageSize | null
  lyrics: LyricsData
}

export type LrclibResult = {
  id: string
  name: string
  trackName: string
  artistName: string
  albumName: string
  duration: number
  instrumental: boolean
  plainLyrics: string
  syncedLyrics: string
}

export type LrclibError = {
  code: number
  name: string
  message: string
}

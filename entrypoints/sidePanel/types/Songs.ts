/* eslint-disable @typescript-eslint/consistent-type-definitions */

// API Last.fm Result Track
export type LastFmTrack = {
  name: string
  artist: string
  url: string
  streamable: string
  listeners?: string
  image: Array<{
    size: string
    '#text': string
  }>
  mbid: string
}

export type LastFmResponse = {
  results: {
    '@attr': {
      for: string
    }
    opensearch: {
      query: {
        role: string
        searchTerms: string
        startPage: string
        '#text': string
      }
      itemsPerPage: string
      startIndex: string
      totalResults: string
    }
    trackmatches: {
      track: LastFmTrack[]
    }
  }
}

// API Deezer Result Track
export type DeezerTrack = {
  id: string
  readable: boolean
  title: string
  title_short: string
  title_version: string
  isrc: string
  link: string
  duration: number
  rank: number
  explicit_lyrics: boolean
  explicit_content_lyrics: number
  explicit_content_cover: number
  preview: string
  md5_image: string
  artist: {
    id: number
    name: string
    link: string
    picture: string
    picture_small: string
    picture_medium: string
    picture_big: string
    picture_xl: string
    tracklist: string
    type: string
  }
  album: {
    id: number
    title: string
    cover: string
    cover_small: string
    cover_medium: string
    cover_big: string
    cover_xl: string
    md5_image: string
    tracklist: string
    type: string
  }
  type: string
}

export type DeezerResponse = {
  data: DeezerTrack[]
  total: number
  next: string
}

export type ImageSize = {
  small?: string | null
  medium?: string | null
  big?: string | null
  xl?: string | null
}

export type Track = {
  id?: string
  title: string
  artist: string
  previewUrl?: string
  image: ImageSize | null
}

export type ShortDetailsSongs = {
  title: string
  artist: string
}

import type { Track, DeezerResponse } from '../types'

interface Props {
  search: string
  signal?: AbortSignal
}
export async function SearchDezzer ({ search, signal }: Props): Promise<Track[]> {
  const url = `https://api.deezer.com/search?q=${encodeURIComponent(search)}`

  try {
    const res = await fetch(url, { signal })

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)

    const data: DeezerResponse = await res.json()

    return data.data.map((track) => ({
      id: track.id,
      title: track.title,
      artist: track.artist.name,
      previewUrl: track.preview,
      image: {
        small: track.album.cover_small,
        medium: track.album.cover_medium,
        big: track.album.cover_big,
        xl: track.album.cover_xl
      }
    }))
  } catch (error) {
    console.error('Error in SearchDezzer:', error)
    throw new Error('Error searching tracks')
  }
}

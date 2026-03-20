/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { LAST_FM_API_URL } from '../constants'
import { type LastFmResponse } from '../types'

interface Props {
  search: string
  signal?: AbortSignal
}

export async function searchLastFm ({ search, signal }: Props) {
  const url = `${LAST_FM_API_URL}?method=track.search&track=${encodeURIComponent(search)}&limit=5&api_key=${import.meta.env.WXT_LAST_FM_API_KEY as string}&format=json`

  try {
    const res = await fetch(url, { signal })

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)

    const data: LastFmResponse = await res.json()

    const songs = data.results.trackmatches.track

    return songs.map((song) => ({
      id: song.mbid !== undefined && song.mbid !== '' ? song.mbid : song.url,
      title: song.name,
      artist: song.artist,
      previewUrl: song.url,
      image: {
        small: song.image.find((img) => img.size === 'small')?.['#text'] ?? null,
        medium: song.image.find((img) => img.size === 'medium')?.['#text'] ?? null,
        big: song.image.find((img) => img.size === 'large')?.['#text'] ?? null,
        xl: song.image.find((img) => img.size === 'extralarge')?.['#text'] ?? null
      }
    }))
  } catch (e) {
    console.error('Error in searchSongs:', e)
    throw new Error('Error searching tracks')
  }
}

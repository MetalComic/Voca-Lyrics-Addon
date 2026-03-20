import { type LrclibResult, type LrclibError, SongWithLyrics } from '../types'
import { LyricsLine } from '../types/lyrics'

export async function searchLrcLib ({ title, artist }: { title: string, artist: string }): Promise<SongWithLyrics> {
  const newTitle = encodeURIComponent(title)
  const newArtist = encodeURIComponent(artist)
  const url = `https://lrclib.net/api/get?artist_name=${newArtist}&track_name=${newTitle}`

  try {
    const res = await fetch(url)
    const lyrics: LrclibResult | LrclibError = await res.json()

    if ('code' in lyrics) {
      throw new Error(lyrics.message)
    }

    // Parsear las líneas sincronizadas
    const lines: LyricsLine[] = lyrics.syncedLyrics
      .split('\n')
      .map(line => {
        const match = line.match(/\[(\d+):(\d+\.\d+)\]\s*(.*)/)
        if (match == null) return null
        const [, min, sec, text] = match
        return {
          text,
          timeInSeconds: parseInt(min) * 60 + parseFloat(sec)
        }
      })
      .filter((l): l is LyricsLine => l !== null) // filtrar nulls

    const songWithLyrics: SongWithLyrics = {
      title,
      artist,
      lyrics: {
        lines,
        isSynced: true
      }
    }

    return songWithLyrics
  } catch (e) {
    console.error(e)
    throw new Error('Error al pedir la letra')
  }
}

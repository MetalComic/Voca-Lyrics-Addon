/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { type SongWithLyrics, type LyricsApiResponse } from '../types'

export async function searchLyrics ({ title, artist }: { title: string, artist: string }) {
  const newTitle = title.split(' ').join('-')
  const newArtist = artist.split(' ').join('-')
  const url = `https://pega-a-letra-pro-pai.onrender.com/api/lyrics?song=${newTitle}&artist=${newArtist}`

  try {
    const res = await fetch(url)
    const lyrics: LyricsApiResponse[] = await res.json()

    const songWithLyrics: SongWithLyrics = { title, artist, lyrics: { lines: lyrics.map(l => ({ text: l.lyrics, timeInSeconds: l.seconds })), isSynced: true } }
    return songWithLyrics
  } catch (e) {
    throw new Error('Error al pedir la letra')
  }
}

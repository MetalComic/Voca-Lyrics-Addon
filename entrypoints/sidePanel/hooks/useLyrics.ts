/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { useCallback, useState } from 'react'
// import { searchLyrics } from '../service/lyrics'
import { SongWithLyrics, type ShortDetailsSongs, type ImageSize } from '../types'
import { searchLrcLib } from '../service/LRCLIBService'

export function useLyrics () {
  const [lyrics, setLyrics] = useState<SongWithLyrics | null>(null)
  const [loading, setLoading] = useState(false)
  const previusSearch = useRef('')

  const getLyrics = useCallback(async ({ title, artist, image, history }: ShortDetailsSongs & { image?: ImageSize | null, history: SongWithLyrics[] }) => {
    if (previusSearch.current === title + artist) return
    previusSearch.current = title + artist

    const cached = history.find(h => h.id === `${title}-${artist}`.replace(/\s+/g, '-').toLowerCase())
    if (cached != null) {
      setLyrics(cached)
      return
    }

    try {
      setLoading(true)
      console.log({ title, artist })
      let newLyrics = await searchLrcLib({ title, artist })
      newLyrics = { ...newLyrics, id: `${title}-${artist}`.replace(/\s+/g, '-').toLowerCase(), image }
      setLyrics(newLyrics)
    } catch (e) {
      throw new Error('Error to get lyrics')
    } finally {
      setLoading(false)
    }
  }, [])

  return { lyrics, getLyrics, loading }
}

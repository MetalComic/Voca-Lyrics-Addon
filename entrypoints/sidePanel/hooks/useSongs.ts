/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Track } from '../types'
import { useState, useRef, useCallback } from 'react'
// import { searchLastFm } from '../service/LastFmService'
import { SearchDezzer } from '../service/DezzerService'

export function useSongs () {
  const [songs, setSongs] = useState<Track[]>([])
  const previusSearch = useRef<string | null>(null)
  const controller = useRef<AbortController | null>(null)

  const getSongs = useCallback(async ({ search }: { search: string }) => {
    console.log('hola useSongs', previusSearch.current)

    if (search === '') {
      setSongs([])
      return
    }
    if (previusSearch.current === search) return

    previusSearch.current = search
    controller.current?.abort()
    controller.current = new AbortController()

    try {
      const newSongs = await SearchDezzer({
        search,
        signal: controller.current.signal
      })
      setSongs(newSongs)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      console.error(error)
    }
  }, [])

  useEffect(() => {
    return () => {
      controller.current?.abort()
    }
  }, [])

  return { songs, getSongs }
}

/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { ArrowLeft, EllipsisVertical, LoaderCircle } from 'lucide-react'
import { PAGE } from '../types'
import { useLyrics } from '../hooks/useLyrics'
import { useEffect, useRef, useState } from 'react'
import { LyricsLine } from '../types/lyrics'
import debounce from 'just-debounce-it'
import { useNavigationStore } from '../store/navigationStore'
import { usePlayerStore } from '../store/playerStore'
import { useHistoryStore } from '../store/historyStore'
import { useSettingsStore } from '../settings/store'
import { OptionsModal } from '../components/modals/OptionsModal'
import { useModal } from '../hooks/useModal'
import { LyricsBackground } from '../components/LyricsBackground'
import { PlayerControls } from '../components/PlayerControls'
import { usePlayerSync } from '../hooks/usePlayerSync'
import { cn } from '@/lib/utils'
import { useSongs } from '../hooks/useSongs'

interface Song {
  title: string
  artist: string
  album: string
  image: string
}

interface YoutubeData {
  title: string
  songs: Song[]
}

export function LyricsPage () {
  const navigate = useNavigationStore(state => state.navigate)
  const previousPage = useNavigationStore(state => state.previousPage)
  const selectedSong = usePlayerStore(state => state.selectedSong)
  const currentTab = usePlayerStore(state => state.currentTab)
  const history = useHistoryStore(state => state.history)
  const addHistoryElement = useHistoryStore(state => state.addHistoryElement)
  const { isOpen, openModal, closeModal } = useModal()

  const { lyricsAlignment, lyricsBlur, lyricsAnimation, lyricsBackground, lyricsFontSize, lyricsSynced } = useSettingsStore()
  const { isPlaying, isShuffle, repeatMode } = usePlayerStore()

  const textAlignClass = lyricsAlignment === 'center' ? 'text-center' : lyricsAlignment === 'right' ? 'text-right' : 'text-left'
  const [searchSongs, setSearchSongs] = useState<YoutubeData>({ title: '', songs: [] })
  const { songs, getSongs } = useSongs()
  const setSelectedSong = usePlayerStore(state => state.setSelectedSong)

  const { lyrics, getLyrics, loading } = useLyrics()

  useEffect(() => {
    try {
      void getLyrics({ ...selectedSong, history })
    } catch (error) {
      console.error(error)
    }
  }, [selectedSong])

  const { currentTime, duration, sendCommand, seek } = usePlayerSync(currentTab)

  const lineRefs = useRef<Array<HTMLLIElement | null>>([])

  const lines = lyrics?.lyrics.lines

  const isActive = (index: number) => {
    if (lines == null) return false
    const line: LyricsLine = lines[index]
    const nextLine: LyricsLine = lines[index + 1]
    const timeskip = 0
    return (
      line !== undefined &&
      currentTime >= line.timeInSeconds + timeskip &&
      (nextLine === undefined || currentTime < nextLine.timeInSeconds + timeskip)
    )
  }

  useEffect(() => {
    if (lyrics != null) {
      addHistoryElement(lyrics)
    }
  }, [lyrics?.id])

  const handleSeek = (time: number) => {
    void seek(time)
  }

  useEffect(() => {
    console.log('Sidepanel: lyrics', lyrics)
  }, [lyrics])

  useEffect(() => {
    console.log('Sidepanel: result songs of youtube', searchSongs)
    const search = searchSongs.songs?.[0] !== undefined
      ? `${searchSongs.songs[0].title} ${searchSongs.songs[0].artist}`
      : searchSongs.title

    if (search !== '') {
      void getSongs({ search })
    }
  }, [searchSongs])

  useEffect(() => {
    console.log('Sidepanel: songs', songs)
    if (songs.length > 0) {
      setSelectedSong(songs[0])
    }
  }, [songs])

  useEffect(() => {
    const handleMessage = (message: any) => {
      if (message.type === 'ytVideoChanged') {
        void (async () => {
          if (currentTab?.id != null) {
            const res = await browser.tabs.sendMessage(currentTab?.id, { type: 'searchSongs' })
            setSearchSongs(res.data)
          }
        })()
      }
    }

    browser.runtime.onMessage.addListener(handleMessage)

    if (currentTab?.id != null) {
      void browser.tabs.sendMessage(currentTab.id, { type: 'ytChangeEvent' })
    }
    return () => {
      if (currentTab?.id != null) {
        void browser.tabs.sendMessage(currentTab.id, { type: 'ytRemoveListener' })
      }
    }
  }, [])

  const [userScrolling, setUserScrolling] = useState(false)

  const handleScrollEnd = debounce(() => {
    setUserScrolling(false)
  }, 1000)

  useEffect(() => {
    const handleUserScroll = () => {
      setUserScrolling(true)
      handleScrollEnd()
    }

    const container = document.querySelector('.lyrics-container')
    container?.addEventListener('scroll', handleUserScroll)

    return () => {
      container?.removeEventListener('scroll', handleUserScroll)
    }
  }, [])

  const scrollToActive = () => {
    const activeIndex = lines?.findIndex((_, index) => isActive(index))
    if (activeIndex !== undefined && activeIndex !== -1) {
      lineRefs.current[activeIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
  }

  useEffect(() => {
    if (!userScrolling && lyricsSynced) {
      scrollToActive()
    }
  }, [currentTime, userScrolling, lyricsSynced])

  const imageUrl = (selectedSong.image != null && selectedSong.image.big !== '') ? selectedSong.image.big : 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1200'

  return (
    <main className={cn('w-full h-screen overflow-hidden bg-background text-foreground relative flex flex-col items-center', `lyrics-size-${lyricsFontSize}`)}>
      {/* Background */}
      <LyricsBackground
        background={lyricsBackground}
        imageUrl={imageUrl}
        lyricsBlur={lyricsBlur}
      />

      <section className='z-10 w-full max-w-md h-full flex flex-col relative'>
        <header className='px-6 py-5 flex items-center justify-between backdrop-blur-md sticky top-0 z-30'>
          <div className='flex items-center gap-4'>
            <button
              onClick={() => navigate(previousPage ?? PAGE.HOME)}
              className='p-2 hover:bg-secondary/40 rounded-full transition-colors'
            >
              <ArrowLeft size={20} />
            </button>
            <div className='flex flex-col text-left'>
              <h2 className='font-black text-sm tracking-tight truncate max-w-37.5 uppercase italic text-primary'>{lyrics?.title}</h2>
              <p className='text-xxs text-muted-foreground font-bold uppercase tracking-widest truncate max-w-30'>{lyrics?.artist}</p>
            </div>
          </div>
          <button
            onClick={openModal}
            className='p-2 hover:bg-secondary/40 rounded-full transition-[colors, transform] hover:scale-110 active:scale-95'
          >
            <EllipsisVertical size={20} />
          </button>
        </header>

        <section className={cn('flex-1 overflow-y-auto lyrics-container px-6 py-8 custom-scrollbar scroll-smooth', loading && 'flex items-center justify-center', lyricsBlur && 'backdrop-blur-[2px]')}>
          {loading
            ? (
              <div className='flex flex-col items-center gap-4 animate-pulse'>
                <LoaderCircle className='animate-spin text-primary' size={48} />
                <p className='text-xxs font-black uppercase tracking-[0.3em] opacity-40'>Sincronizando letras...</p>
              </div>
              )
            : (
              <ul className={cn('flex flex-col gap-6 pb-40', lyricsAnimation && 'animate-in fade-in slide-in-from-bottom-5 duration-1000 ease-out')}>
                {lyrics?.lyrics.lines.map((line, index) => {
                  const active = isActive(index)
                  return (
                    <li
                      key={index}
                      ref={el => { lineRefs.current[index] = el }}
                      className='w-full transition-transform duration-700'
                    >
                      <button
                        onClick={() => { void handleSeek(line.timeInSeconds) }}
                        className={cn(
                          'group relative w-full font-black tracking-tight transition-all duration-500 rounded-2xl px-4 py-2 leading-(--lyrics-leading)',
                          textAlignClass,
                          (!lyricsSynced || !active) ? 'text-(length:--lyrics-font)' : 'text-[calc(var(--lyrics-font)*1.2)]',
                          !lyricsSynced
                            ? 'text-foreground opacity-90 hover:opacity-100'
                            : active
                              ? 'text-primary scale-105 opacity-100'
                              : 'text-foreground scale-100 opacity-20 blur-[1px] hover:opacity-60 hover:blur-0'
                        )}
                      >
                        {lyricsSynced && active && (
                          <span className='absolute inset-0 bg-primary/10 blur-2xl rounded-full -z-10 animate-pulse' />
                        )}
                        <span>
                          {line.text}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              )}
        </section>

        {/* Player Controls */}
        <PlayerControls
          currentTime={currentTime}
          duration={duration}
          isPlaying={isPlaying}
          isShuffle={isShuffle}
          repeatMode={repeatMode}
          onSeek={handleSeek}
          onController={(action) => { void sendCommand(action) }}
        />
      </section>

      <OptionsModal isOpen={isOpen} onClose={closeModal} />
    </main>
  )
}

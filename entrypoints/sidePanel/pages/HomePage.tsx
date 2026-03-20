/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Mic, Search } from 'lucide-react'
import { Header } from '../components/Header'
import { cn } from '@/lib/utils'
import { PAGE } from '../types'
import { SearchModal } from '../components/modals/SearchModal'
import { AudioLinesIcon, AudioLinesIconHandle } from '../components/icons/AudioLinesIcon'
import { useState, useEffect } from 'react'
import { useSongs } from '../hooks/useSongs'
import { useNavigationStore } from '../store/navigationStore'
import { usePlayerStore } from '../store/playerStore'
import { PageLayout } from '../components/PageLayout'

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

export function HomePage ({ initialSearch }: { initialSearch: React.RefObject<boolean> }) {
  const [showSearch, setShowSearch] = useState(false)
  const [searchSongs, setSearchSongs] = useState<YoutubeData>({ title: '', songs: [] })
  const { songs, getSongs } = useSongs()
  const [status, setStatus] = useState<'idle' | 'searching' | 'error'>('idle')

  const navigate = useNavigationStore(state => state.navigate)
  const setSelectedSong = usePlayerStore(state => state.setSelectedSong)
  const setCurrentTab = usePlayerStore(state => state.setCurrentTab)

  const handleAutoSearch = async () => {
    setStatus('searching')
    try {
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true })

      if (tab.id === undefined) {
        setStatus('idle')
        return
      }

      if (tab.url?.includes('youtube.com') === true) {
        const res = await browser.tabs.sendMessage(tab.id, { type: 'searchSongs' })
        if (typeof res === 'undefined') {
          setStatus('idle')
          return
        }
        setSearchSongs(res.data)
      } else {
        setStatus('idle')
      }
      setCurrentTab(tab)
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  useEffect(() => {
    if (!initialSearch.current) {
      void handleAutoSearch()
      initialSearch.current = true
      return
    }
    const search = searchSongs.songs?.[0] !== undefined
      ? `${searchSongs.songs[0].title} ${searchSongs.songs[0].artist}`
      : searchSongs.title

    if (search !== '') {
      void getSongs({ search })
    }
  }, [searchSongs])

  useEffect(() => {
    if (songs.length > 0) {
      setSelectedSong(songs[0])
      navigate(PAGE.LYRICS)
      setStatus('idle')
    } else if (searchSongs.title !== '' || searchSongs.songs.length > 0) {
      // If we searched but found nothing in our DB
      // We might want to show a state, but for now just idle
      setStatus('idle')
    }
  }, [songs])

  const iconRef = useRef<AudioLinesIconHandle>(null)

  useEffect(() => {
    if (status === 'searching') {
      setTimeout(() => {
        iconRef.current?.startAnimation()
      }, 0)
    } else {
      iconRef.current?.stopAnimation()
    }
  }, [status])

  return (
    <>
      <PageLayout
        background={
          <div className='absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0'>
            <div className='absolute -top-48 -left-48 w-120 h-120 bg-primary/10 rounded-full blur-[120px] animate-pulse transition-colors duration-1000' />
            <div className='absolute -bottom-48 -right-48 w-120 h-120 bg-primary/5 rounded-full blur-[120px] animate-pulse transition-colors duration-1000' style={{ animationDelay: '3s' }} />
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-tr from-primary/2 to-transparent' />
          </div>
        }
        header={
          <Header>
            <button
              onClick={() => setShowSearch(true)}
              className='hidden [@media(max-height:600px)]:flex size-sm items-center bg-secondary/10 hover:bg-secondary/20 border border-border/20 rounded-2xl transition-colors duration-300 group overflow-hidden backdrop-blur-md'
            >
              <div className='w-8 h-8 text-muted-foreground/60 group-hover:text-primary transition-colors flex justify-center items-center'>
                <Search size={18} strokeWidth={2.5} />
              </div>
            </button>
          </Header>
        }
      >
        <section className='relative h-full flex flex-col p-6 pb-24 w-full transition-transform duration-150 z-10'>
          <div className='flex-1 flex flex-col justify-center items-center gap-10'>
            {/* Main Identification Button */}
            <div className='relative flex items-center justify-center'>
              {/* Animated Rings */}
              {status === 'searching' && (
                <>
                  <div className='absolute w-44 h-44 border-2 border-primary/30 rounded-full animate-ping pointer-events-none' />
                  <div className='absolute w-60 h-60 border border-primary/20 rounded-full animate-ping pointer-events-none' style={{ animationDelay: '0.4s' }} />
                  <div className='absolute w-80 h-80 border border-primary/10 rounded-full animate-ping pointer-events-none' style={{ animationDelay: '0.8s' }} />
                </>
              )}

              <button
                onClick={() => { void handleAutoSearch() }}
                disabled={status === 'searching'}
                className={cn(
                  'relative flex flex-col justify-center items-center w-48 h-48 rounded-full',
                  'bg-linear-to-br from-primary to-primary/80 text-primary-foreground',
                  'shadow-[0_20px_60px_-15px_rgba(var(--primary),0.5)]',
                  'transition-[transform,shadow,background-color,border-color] duration-500 hover:scale-105 active:scale-95 disabled:scale-100',
                  'group overflow-hidden border-8 border-background/10 backdrop-blur-sm'
                )}
              >
                <div className='absolute inset-0 bg-linear-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000' />

                <div className={cn('transition-[opacity,transform] duration-500', status === 'searching' ? 'scale-0 opacity-0' : 'scale-100 opacity-100')}>
                  <Mic size={64} strokeWidth={2.5} className='drop-shadow-lg' />
                </div>

                {status === 'searching' && (
                  <div className='absolute inset-0 flex items-center justify-center animate-in zoom-in duration-500'>
                    <AudioLinesIcon ref={iconRef} size={80} className='text-primary-foreground' />
                  </div>
                )}

                <span className='mt-2 text-xxs font-black uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 group-hover:tracking-[0.3em] transition-opacity duration-150'>
                  {status === 'searching' ? 'Escuchando' : 'Tocar'}
                </span>
              </button>
            </div>

            <div className='flex flex-col items-center text-center space-y-4 max-w-[80%]'>
              <div className='space-y-1.5'>
                <h1 className='text-2xl font-black leading-tight tracking-tight'>
                  {status === 'idle' ? '¿Qué canción es esta?' : status === 'searching' ? 'Identificando...' : 'Algo salió mal'}
                </h1>
                <p className='text-muted-foreground/80 text-tiny font-bold uppercase tracking-wider'>
                  {status === 'idle'
                    ? 'Pulsa para descubrir la letra al instante'
                    : status === 'searching'
                      ? 'Asegúrate de que la música se escuche bien'
                      : 'Inténtalo de nuevo en unos segundos'}
                </p>
              </div>

              {status !== 'searching' && (
                <div className='w-12 h-1 bg-primary/20 rounded-full' />
              )}
            </div>

            <button
              onClick={() => setShowSearch(true)}
              className='w-full max-w-70 h-12 relative flex items-center bg-secondary/30 hover:bg-secondary/50 border border-border/40 rounded-2xl transition-colors duration-300 group overflow-hidden [@media(max-height:600px)]:hidden'
            >
              <div className='absolute left-4 z-10 text-muted-foreground/60 group-hover:text-primary transition-colors'>
                <Search size={18} strokeWidth={2.5} />
              </div>
              <span className='pl-12 text-tiny font-black uppercase tracking-widest text-muted-foreground/70 group-hover:text-foreground transition-colors'>
                Buscar manualmente...
              </span>
            </button>
          </div>
        </section>
      </PageLayout>
      <SearchModal isOpen={showSearch} onClose={() => setShowSearch(false)} />
    </>
  )
}

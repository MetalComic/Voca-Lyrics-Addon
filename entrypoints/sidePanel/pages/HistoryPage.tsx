/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Trash2, History, Music } from 'lucide-react'
import { PAGE } from '../types'
import { CardMusic } from '../components/CardMusic'
import { useNavigationStore } from '../store/navigationStore'
import { usePlayerStore } from '../store/playerStore'
import { useHistoryStore } from '../store/historyStore'
import { PageLayout } from '../components/PageLayout'

export function HistoryPage () {
  const navigate = useNavigationStore(state => state.navigate)
  const setSelectedSong = usePlayerStore(state => state.setSelectedSong)
  const history = useHistoryStore(state => state.history)
  const clearHistory = useHistoryStore(state => state.clearHistory)

  const handleLyrics = (title: string, artist: string, image?: string) => () => {
    setSelectedSong({ title, artist, image: image ?? '' })
    navigate(PAGE.LYRICS)
  }

  return (
    <PageLayout
      header={
        <header className='px-6 py-5 flex items-center justify-between border-b border-border/40 bg-background/60 backdrop-blur-xl sticky top-0 z-20'>
          <div>
            <h1 className='text-xl font-black tracking-tight flex items-center gap-2'>
              <History className='text-primary' size={20} />
              Historial
            </h1>
            <p className='text-xxs text-muted-foreground font-medium uppercase tracking-widest'>Tus últimas búsquedas</p>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className='p-2 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded-xl transition-colors duration-300 group'
              title='Limpiar historial'
            >
              <Trash2 size={18} className='group-hover:scale-110 transition-transform' />
            </button>
          )}
        </header>
      }
    >
      <section className='flex-1 overflow-y-auto px-6 py-4 custom-scrollbar scroll-smooth'>
        <div className='flex flex-col gap-3 pb-24'>
          {history.length > 0
            ? (
                history.map((lyrics, index) => (
                  <div
                    key={lyrics.id}
                    className='animate-in fade-in slide-in-from-bottom-2 duration-700 fill-mode-both'
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CardMusic
                      title={lyrics.title}
                      artist={lyrics.artist}
                      image={lyrics.image ?? ''}
                      handleSelectedSong={() => handleLyrics(lyrics.title, lyrics.artist, lyrics.image ?? '')()}
                    />
                  </div>
                ))
              )
            : (
              <div className='flex flex-col items-center justify-center py-24 w-full text-center space-y-4 opacity-40'>
                <div className='p-6 bg-secondary/20 rounded-full animate-pulse'>
                  <Music size={40} className='text-muted-foreground' />
                </div>
                <div>
                  <p className='text-sm font-black uppercase tracking-widest'>Sin historial</p>
                  <p className='text-xxs font-bold'>Las canciones que busques aparecerán aquí</p>
                </div>
              </div>
              )}
        </div>
      </section>
    </PageLayout>
  )
}

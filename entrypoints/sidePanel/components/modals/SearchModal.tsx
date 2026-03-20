/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Minimize2, Search } from 'lucide-react'
import { useSongs } from '../../hooks/useSongs'
import debounce from 'just-debounce-it'
import { PAGE, type Track } from '../../types'
import { CardMusic } from '../CardMusic'
import { useState, useCallback } from 'react'
import { useNavigationStore } from '../../store/navigationStore'
import { usePlayerStore } from '../../store/playerStore'
import { BaseModal } from './BaseModal'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal ({ isOpen, onClose }: Props) {
  const [search, updateSearch] = useState('')
  const { songs, getSongs } = useSongs()

  const navigate = useNavigationStore(state => state.navigate)
  const setSelectedSong = usePlayerStore(state => state.setSelectedSong)

  const debouncedGetSongs = useCallback(debounce(getSongs, 350), [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    void getSongs({ search })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    updateSearch(newValue)
    void debouncedGetSongs({ search: newValue })
  }

  const handleSelectedSong = ({ title, artist, image }: Track) => {
    setSelectedSong({ title, artist, image })
    navigate(PAGE.LYRICS)
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      className='max-h-4/5 sm:max-h-4/5 rounded-t-none rounded-b-4xl sm:rounded-4xl flex flex-col'
      showBackdrop={false}
      classContainer='items-start sm:items-center'
    >
      <div className='absolute inset-0 bg-primary/5 -z-10' />
      <div className='w-full flex justify-between items-center gap-4 p-6'>
        <form
          className='flex-1 relative'
          onSubmit={handleSubmit}
        >
          <div className='absolute left-5 top-1/2 -translate-y-1/2 text-primary'>
            <Search size={22} strokeWidth={2.5} />
          </div>
          <input
            autoFocus
            className='w-full h-12 pl-14 pr-6 bg-secondary/20 rounded-2xl border-none ring-2 ring-primary/10 focus:ring-primary/40 focus:bg-background transition-[background-color,ring] duration-300 outline-none font-bold placeholder:text-muted-foreground/40'
            name='query'
            value={search}
            placeholder='¿Qué quieres escuchar?'
            onChange={handleChange}
          />
        </form>
        <button onClick={onClose} className='p-2 hover:bg-secondary/40 rounded-full transition-colors text-muted-foreground'>
          <Minimize2 size={24} className='transition-transform hover:scale-110 active:scale-90' />
        </button>
      </div>
      {/* Search result songs */}
      <div className='flex-1 flex flex-col gap-4 overflow-y-auto overflow-x-hidden px-5 pb-5'>
        {
        songs.length > 0
          ? (
            <ul className=' gap-2 flex flex-col'>
              {
                songs.map(song => (
                  <li key={song.id}>
                    <CardMusic {...song} handleSelectedSong={handleSelectedSong} isSearch />
                  </li>
                ))
              }
            </ul>
            )
          : (
            <div className='flex flex-col justify-center items-center gap-4 h-full text-sm'>
              <p>No se encontraron canciones</p>
            </div>
            )
          }

      </div>
    </BaseModal>
  )
}

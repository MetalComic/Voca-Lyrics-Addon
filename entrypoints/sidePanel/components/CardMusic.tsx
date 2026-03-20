/* eslint-disable @typescript-eslint/explicit-function-return-type */
import type { Track } from '../types'
import { Music2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props extends Track {
  handleSelectedSong?: ({ title, artist, image }: Track) => void
  styles?: string
  isSearch?: boolean
}

export function CardMusic ({ title, artist, image, handleSelectedSong, styles = '', isSearch = false }: Props) {
  const imageUrl = (image !== undefined && image !== null && image.small !== '')
    ? image.small
    : 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&auto=format&fit=crop'

  return (
    <button
      onClick={() => handleSelectedSong?.({ title, artist, image })}
      className={cn(
        'group relative flex items-center gap-4 w-full p-3 rounded-4xl bg-secondary/5 border border-border/40 hover:bg-secondary/10 hover:border-primary/20 transition-[background-color,border-color,transform] duration-300 active:scale-[0.98]',
        styles
      )}
    >
      <div className='relative shrink-0'>
        <div className='absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity' />
        <img
          className='relative rounded-2xl size-14 object-cover border border-border/50 shadow-sm transition-transform duration-500 group-hover:scale-105'
          src={imageUrl}
          alt={title}
        />
        {(image === undefined || image === null || image.small === '') && (
          <div className='absolute inset-0 flex items-center justify-center bg-secondary/20 rounded-2xl'>
            <Music2 size={20} className='text-muted-foreground/50' />
          </div>
        )}
      </div>

      <div className='flex flex-col text-left min-w-0 flex-1 pr-2'>
        <h4 className={cn('font-black text-sm text-foreground tracking-tight group-hover:text-primary transition-colors', isSearch ? 'line-clamp-2' : 'truncate')}>
          {title}
        </h4>
        <span className={cn('text-xxs text-muted-foreground font-bold uppercase tracking-widest opacity-70', isSearch ? 'line-clamp-1' : 'truncate')}>
          {artist}
        </span>
      </div>

      <div className='shrink-0 opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-300 translate-x-2 group-hover:translate-x-0 pr-2'>
        <div className='size-8 bg-primary/10 rounded-full flex items-center justify-center text-primary'>
          <Music2 size={14} />
        </div>
      </div>
    </button>
  )
}

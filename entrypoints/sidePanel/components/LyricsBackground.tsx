/* eslint-disable @typescript-eslint/explicit-function-return-type */
import type { LyricsBackground as LyricsBackgroundType } from '../settings/types'
import { cn } from '@/lib/utils'

interface LyricsBackgroundProps {
  background: LyricsBackgroundType
  imageUrl?: string | null
  lyricsBlur: boolean
  className?: string
}

export function LyricsBackground ({ background, imageUrl, lyricsBlur, className }: LyricsBackgroundProps) {
  return (
    <div className={cn('absolute inset-0 z-0 overflow-hidden pointer-events-none', className)}>
      {/* Simple */}
      {background === 'simple' && (
        <div className='absolute inset-0 bg-background transition-colors duration-1000' />
      )}

      {/* Album Art */}
      {background === 'album-art' && (
        <>
          <div
            className={cn(
              'absolute inset-0 bg-cover bg-center scale-110 transition-[opacity,transform] duration-1000',
              lyricsBlur ? 'blur-xl opacity-80' : 'opacity-20'
            )}
            style={{ backgroundImage: `url(${String(imageUrl)})` }}
          />
          <div className='absolute inset-0 bg-linear-to-b from-background/40 via-background/60 to-background shadow-inner' />
        </>
      )}

      {/* Animated Gradient */}
      {background === 'animated-gradient' && (
        <div
          className='absolute inset-0 bg-linear-to-br from-primary/20 via-background to-secondary/10 animate-gradient-slow'
        />
      )}

      {/* Animated Mesh */}
      {background === 'animated-mesh' && (
        <div className='absolute inset-0 opacity-30 animate-mesh' />
      )}

      {/* Shared Brand Overlay */}
      <div className='absolute inset-0 bg-primary/10 mix-blend-soft-light transition-opacity duration-1000' />
      <div className='absolute top-0 left-0 w-full h-1/3 bg-linear-to-b from-primary/10 to-transparent' />
    </div>
  )
}

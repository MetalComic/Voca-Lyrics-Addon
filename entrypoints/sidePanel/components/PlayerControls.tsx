/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import { Slider } from './ui/slider'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface PlayerControlsProps {
  currentTime: number
  duration: number
  isPlaying: boolean
  isShuffle: boolean
  repeatMode: string
  onSeek: (time: number) => void
  onController: (action: string) => void
  className?: string
}

export function PlayerControls ({
  currentTime,
  duration,
  isPlaying,
  isShuffle,
  repeatMode,
  onSeek,
  onController,
  className
}: PlayerControlsProps) {
  const [hoverTime, setHoverTime] = useState<number | null>(null)
  const [hoverPosition, setHoverPosition] = useState(0)
  const [hover, setHover] = useState(false)
  const [dragTime, setDragTime] = useState<number | null>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  const sliderTime = dragTime !== null ? dragTime : currentTime

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const updateTooltip = (time: number) => {
    if (sliderRef.current === null) return
    const rect = sliderRef.current.getBoundingClientRect()
    const percent = time / duration
    const rawPosition = percent * rect.width
    const tooltipWidth = 40
    const min = tooltipWidth / 2
    const max = rect.width - tooltipWidth / 2
    const clampedPosition = Math.min(Math.max(rawPosition, min), max)
    setHoverTime(time)
    setHoverPosition(clampedPosition)
  }

  const handleHover = (e: React.MouseEvent<HTMLDivElement>) => {
    setHover(true)
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const time = percent * duration
    updateTooltip(time)
  }

  const handleHoverLeave = () => {
    setHover(false)
    setHoverPosition(0)
    setHoverTime(null)
  }

  return (
    <footer className={cn('w-full px-6 py-8 pb-10 relative z-20', className)}>
      {/* Solid background that blocks animated BG from bleeding through */}
      <div className='absolute inset-0 bg-background' />
      <div className='absolute inset-x-0 -top-12 h-12 bg-linear-to-t from-background to-transparent pointer-events-none' />
      <div className='relative space-y-6'>
        <section className='relative group'>
          <Slider
            ref={sliderRef}
            min={0}
            max={duration}
            value={[sliderTime]}
            onValueChange={(value) => {
              const time = value[0]
              setDragTime(time)
              updateTooltip(time)
            }}
            onValueCommit={(value) => {
              const time = value[0]
              setDragTime(null)
              onSeek(time)
            }}
            onMouseMove={(e) => handleHover(e)}
            onMouseLeave={() => handleHoverLeave()}
            className='cursor-pointer'
          />
          <div
            className={cn(
              'absolute -top-10 px-3 py-1.5 bg-primary text-primary-foreground text-xxs font-black rounded-lg shadow-xl shadow-primary/20 transition-[opacity,transform,scale] duration-200',
              hover ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
            )}
            style={{
              left: hover ? `${hoverPosition}px` : '50%',
              transform: 'translateX(-50%)'
            }}
          >
            <span className='text-primary-foreground'>
              {formatTime(hoverTime ?? 0)}
            </span>
            <div className='absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45' />
          </div>

          <div className='flex justify-between items-center mt-2 px-1'>
            <span className='text-xxs font-bold text-muted-foreground'>{formatTime(sliderTime)}</span>
            <span className='text-xxs font-bold text-muted-foreground/40'>{formatTime(duration)}</span>
          </div>
        </section>

        <div className='flex items-center justify-between gap-2 bg-secondary/10 p-2 rounded-4xl border border-border/20 backdrop-blur-xl shadow-2xl shadow-primary/5'>
          <button
            onClick={() => onController('shuffle')}
            className={cn(
              'p-3 transition-colors rounded-full relative group',
              isShuffle ? 'text-primary' : 'text-muted-foreground hover:text-primary'
            )}
            title='Mezcla'
          >
            <Shuffle size={18} className={cn('group-active:scale-90 transition-transform', isShuffle ? 'stroke-[3px]' : 'stroke-2')} />
            {isShuffle && <div className='absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full' />}
          </button>

          <div className='flex items-center gap-1'>
            <button
              onClick={() => onController('back')}
              className='p-3 text-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/5 group'
            >
              <SkipBack size={22} fill='currentColor' className='group-active:scale-90 transition-transform' />
            </button>

            <button
              onClick={() => onController('play')}
              className='relative w-15 h-15 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-xl shadow-primary/40 hover:scale-105 active:scale-95 transition-[transform,box-shadow,background-color] group overflow-hidden border-2 border-primary-foreground/10'
            >
              <div className='absolute inset-0 bg-linear-to-tr from-primary-foreground/0 via-primary-foreground/20 to-primary-foreground/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700' />
              {isPlaying ? <Pause size={26} fill='currentColor' /> : <Play size={26} fill='currentColor' className='ml-1' />}
            </button>

            <button
              onClick={() => onController('next')}
              className='p-3 text-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/5 group'
            >
              <SkipForward size={22} fill='currentColor' className='group-active:scale-90 transition-transform' />
            </button>
          </div>

          <button
            onClick={() => onController('loop')}
            className={cn(
              'p-3 transition-colors rounded-full relative group',
              repeatMode !== 'none' ? 'text-primary' : 'text-muted-foreground hover:text-primary'
            )}
            title='Repetir'
          >
            <Repeat size={18} className={cn('group-active:scale-90 transition-transform', repeatMode !== 'none' ? 'stroke-[3px]' : 'stroke-2')} />
            {repeatMode !== 'none' && (
              <div className='absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center'>
                <div className='w-1 h-1 bg-primary rounded-full' />
                {repeatMode === 'one' && <span className='text-nano font-black -mt-1'>1</span>}
              </div>
            )}
          </button>
        </div>
      </div>
    </footer>
  )
}

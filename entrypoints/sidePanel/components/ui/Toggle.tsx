/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { cn } from '@/lib/utils'

interface ToggleProps {
  active: boolean
  onClick: () => void
}

export function Toggle ({ active, onClick }: ToggleProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={cn(
        'relative w-10 h-5 rounded-full transition-[background-color,box-shadow] duration-300 shadow-inner',
        active
          ? 'bg-primary shadow-primary/20'
          : 'bg-secondary'
      )}
    >
      <div
        className={cn(
          'absolute top-1 left-1 w-3 h-3 bg-background rounded-full transition-[transform,background-color,box-shadow] duration-300 shadow-sm',
          active ? 'translate-x-5 scale-110' : 'scale-90'
        )}
      />
    </button>
  )
}

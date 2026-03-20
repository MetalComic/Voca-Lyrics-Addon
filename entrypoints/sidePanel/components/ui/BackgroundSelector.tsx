/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { cn } from '@/lib/utils'
import { ElementType } from 'react'

export interface BackgroundOption<T extends string> {
  id: T
  label: string
  icon: ElementType<{ size?: number, className?: string }>
}

interface BackgroundSelectorProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: Array<BackgroundOption<T>>
  className?: string
}

export function BackgroundSelector<T extends string> ({ value, onChange, options, className }: BackgroundSelectorProps<T>) {
  return (
    <div className={cn('grid grid-cols-2 gap-3', className)}>
      {options.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={cn(
              'flex items-center gap-3 p-4 rounded-3xl border transition-[background-color,color,border-color,box-shadow,transform] duration-300',
              value === item.id
                ? 'bg-primary/5 border-primary ring-1 ring-primary/20 shadow-lg shadow-primary/5'
                : 'bg-secondary/10 border-transparent text-muted-foreground hover:border-primary/20'
            )}
          >
            {Icon != null && <Icon size={16} />}
            <span className='text-xxs font-bold truncate'>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

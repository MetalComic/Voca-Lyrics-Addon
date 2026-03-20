/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { cn } from '@/lib/utils'
import { ElementType } from 'react'

export interface SegmentedControlOption<T extends string> {
  id: T
  label?: string
  icon?: ElementType<{ size?: number, className?: string }>
}

interface SegmentedControlProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: Array<SegmentedControlOption<T>>
  className?: string
  size?: 'sm' | 'md'
}

export function SegmentedControl<T extends string> ({ value, onChange, options, className, size = 'md' }: SegmentedControlProps<T>) {
  return (
    <div className={cn('flex gap-1 bg-secondary/20 p-1 rounded-2xl', className)}>
      {options.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={cn(
              'flex-1 flex justify-center items-center rounded-xl transition-colors duration-300',
              size === 'sm' ? 'p-2.5' : 'p-3',
              value === item.id
                ? 'bg-background text-primary shadow-sm'
                : 'text-muted-foreground hover:bg-background/50'
            )}
          >
            {Icon != null && <Icon size={size === 'sm' ? 18 : 20} className={item.label != null ? 'mr-2' : ''} />}
            {item.label != null && <span className={cn('font-bold', size === 'sm' ? 'text-nano' : 'text-xxs')}>{item.label}</span>}
          </button>
        )
      })}
    </div>
  )
}

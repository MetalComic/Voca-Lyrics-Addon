/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { cn } from '@/lib/utils'
import { ElementType } from 'react'

export interface ColorThemeOption<T extends string> {
  id: T
  label: string
  colorClass?: string
  icon: ElementType<{ size?: number, className?: string }>
}

interface ColorThemePickerProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: Array<ColorThemeOption<T>>
  className?: string
}

export function ColorThemePicker<T extends string> ({ value, onChange, options, className }: ColorThemePickerProps<T>) {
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
                ? 'bg-primary/5 border-primary ring-1 ring-primary/20 shadow-lg shadow-primary/5 scale-102 text-foreground'
                : 'bg-secondary/10 border-transparent text-muted-foreground hover:border-primary/20 hover:text-foreground'
            )}
          >
            {item.colorClass != null && <div className={cn('size-4 rounded-full shadow-sm shrink-0', item.colorClass)} />}
            {item.colorClass == null && <Icon size={16} />}
            <span className='text-xxs font-bold truncate'>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

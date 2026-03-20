/* eslint-disable @typescript-eslint/explicit-function-return-type */
import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItemProps {
  icon: LucideIcon
  label: string
  value?: string
  onClick?: () => void
  children?: React.ReactNode
  className?: string
}

export function NavItem ({ icon: Icon, label, value, onClick, children, className }: NavItemProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between p-4 bg-secondary/20 hover:bg-secondary/40 rounded-2xl transition-[background-color,border-color] duration-300 cursor-pointer group border border-border/50',
        className
      )}
      onClick={onClick}
    >
      <div className='flex items-center gap-3'>
        <div className='p-2 bg-background rounded-xl ring-1 ring-border group-hover:ring-primary/30 transition-[box-shadow,ring]'>
          <Icon size={18} className='text-muted-foreground group-hover:text-primary transition-colors' />
        </div>
        <span className='font-medium text-sm'>{label}</span>
      </div>
      <div className='flex items-center gap-2'>
        {(value !== undefined && value !== '') && (
          <span className='text-xxs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider'>
            {value}
          </span>
        )}
        {children ?? <ChevronRight size={16} className='text-muted-foreground/50 group-hover:translate-x-0.5 transition-transform' />}
      </div>
    </div>
  )
}

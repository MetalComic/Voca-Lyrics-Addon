/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { cn } from '@/lib/utils'
interface SectionTitleProps {
  children: React.ReactNode
  className?: string
}

export function SectionTitle ({ children, className }: SectionTitleProps) {
  return (
    <h3 className={cn('text-xxs font-bold uppercase tracking-[0.2em] text-muted-foreground/80 px-2 mb-2 mt-6 flex items-center gap-2', className)}>
      <span className='w-1 h-1 rounded-full bg-primary/40' />
      {children}
    </h3>
  )
}

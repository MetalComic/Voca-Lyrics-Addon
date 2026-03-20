/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEscKey } from '../../hooks/useEscKey'
import { cn } from '@/lib/utils'

interface BaseModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode

  classContainer?: string

  showBackdrop?: boolean
  showCloseButton?: boolean
  closeButtonSize?: number

  className?: string
}

export function BaseModal ({
  isOpen,
  onClose,
  children,
  classContainer,
  showBackdrop = true,
  showCloseButton = true,
  closeButtonSize = 18,
  className
}: BaseModalProps) {
  useEscKey(onClose)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={cn('fixed inset-0 z-50 flex p-0 sm:p-4 items-center justify-center', classContainer)}>
          <motion.div
            key='backdrop'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={cn('absolute inset-0', showBackdrop && 'bg-background/60 backdrop-blur-md')}
            onClick={onClose}
          />

          <motion.div
            key='modal'
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={cn(
              'relative w-full max-w-md bg-background border-t sm:border border-border/50 shadow-2xl rounded-[40px] overflow-hidden',
              className
            )}
          >
            {showCloseButton && (
              <button
                onClick={onClose}
                className='absolute top-6 right-6 p-2 hover:bg-secondary rounded-full border border-transparent hover:border-border/50 transition-colors z-10'
              >
                <X size={closeButtonSize} />
              </button>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

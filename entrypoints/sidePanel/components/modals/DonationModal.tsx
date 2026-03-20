/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Heart, Coffee, ExternalLink, Sparkles } from 'lucide-react'
import { BaseModal } from './BaseModal'

interface DonationModalProps {
  isOpen: boolean
  onClose: () => void
}

const handleRedirectToBuyMeACoffee = (): void => {
  void browser.tabs.create({ url: 'https://ko-fi.com/metalcomic' })
}

export function DonationModal ({ isOpen, onClose }: DonationModalProps) {
  return (
    <BaseModal isOpen={isOpen} onClose={onClose} className='max-w-xs'>
      <div className='absolute inset-0 bg-primary/5 -z-10' />

      <div className='p-8 pt-12 flex flex-col items-center text-center'>
        <div className='relative mb-6'>
          <div className='absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-150 animate-pulse' />
          <div className='relative w-22 h-22 bg-primary flex items-center justify-center rounded-4xl text-primary-foreground shadow-2xl rotate-3 border-4 border-primary-foreground/10'>
            <Heart size={44} strokeWidth={2.5} fill='currentColor' />
          </div>
        </div>

        <h3 className='text-2xl font-black tracking-tight mb-2 text-foreground'>¡Hola!</h3>
        <p className='text-xs text-muted-foreground font-bold leading-relaxed mb-8 px-2'>
          Voca Lyrics es un proyecto hecho con pasión. Si te gusta, considera apoyarme para seguir mejorando.
        </p>

        <div className='w-full flex flex-col gap-3'>
          <button
            onClick={handleRedirectToBuyMeACoffee}
            className='w-full flex items-center justify-between p-4 bg-orange-500 text-white rounded-3xl shadow-lg shadow-orange-500/20 transition-[transform,shadow] duration-300 hover:scale-102 active:scale-95 group border-2 border-orange-400/20'
          >
            <div className='flex items-center gap-3'>
              <div className='p-2 bg-white/20 rounded-xl group-hover:rotate-6 transition-transform'>
                <Coffee size={18} />
              </div>
              <span className='text-sm font-black'>Invítame un café</span>
            </div>
            <ExternalLink size={14} />
          </button>
          <button className='w-full items-center justify-between p-4 bg-primary text-primary-foreground rounded-3xl shadow-lg shadow-primary/20 transition-[transform,shadow] duration-300 hover:scale-102 active:scale-95 group border-2 border-primary-foreground/10 hidden'>
            <div className='flex items-center gap-3'>
              <div className='p-2 bg-primary-foreground/20 rounded-xl group-hover:scale-110 transition-transform'>
                <Sparkles size={18} />
              </div>
              <span className='text-sm font-black'>Apoyo Premium</span>
            </div>
            <ExternalLink size={14} />
          </button>
        </div>

        <p className='mt-8 text-xxs text-muted-foreground/60 font-black uppercase tracking-widest'>
          Gracias por ser parte
        </p>
      </div>
    </BaseModal>
  )
}

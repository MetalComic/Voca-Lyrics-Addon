import { JSX } from 'react'

export function Header ({ children }: { children?: JSX.Element }): JSX.Element {
  return (
    <header className='flex items-center gap-3 p-5'>
      <div className='relative group'>
        <div className='absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-700' />
        <img
          src='/icon.webp'
          alt='icon'
          className='relative w-10 h-10 rounded-xl shadow-2xl shadow-primary/20 group-hover:scale-105 transition-transform duration-500 border border-foreground/10'
        />
      </div>
      <div className='flex-1'>
        <h1 className='font-black text-xl tracking-tighter italic uppercase bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent'>
          VocaLyrics
        </h1>
        <div className='h-0.5 w-6 bg-primary rounded-full mt-0.5 opacity-50' />
      </div>
      <div>
        {children}
      </div>
    </header>
  )
}

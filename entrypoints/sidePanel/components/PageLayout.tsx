/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Navbar } from './Navbar'

interface PageLayoutProps {
  children: React.ReactNode
  header: React.ReactNode
  showNavbar?: boolean
  background?: React.ReactNode
}

export function PageLayout ({ children, header, showNavbar = true, background }: PageLayoutProps) {
  return (
    <main className='w-full h-screen overflow-hidden bg-background text-foreground transition-colors duration-300 flex justify-center items-center'>
      {background}
      <section className='w-full max-w-md mx-auto h-full flex flex-col relative'>
        {header}
        {children}
        {showNavbar && <Navbar />}
      </section>
    </main>
  )
}

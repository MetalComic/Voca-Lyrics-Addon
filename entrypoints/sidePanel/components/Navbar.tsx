/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { History, Home, Settings } from 'lucide-react'
import { PAGE } from '../types'
import { cn } from '@/lib/utils'
import { useNavigationStore } from '../store/navigationStore'

export function Navbar () {
  const navigate = useNavigationStore(state => state.navigate)
  const currentPage = useNavigationStore(state => state.currentPage)

  const navItems = [
    { page: PAGE.HOME, icon: Home, label: 'Inicio' },
    { page: PAGE.HISTORY, icon: History, label: 'Historial' },
    { page: PAGE.SETTINGS, icon: Settings, label: 'Ajustes' }
  ]

  return (
    <nav className='absolute flex bottom-2 left-2 right-2 rounded-2xl border border-border bg-sidebar/80 backdrop-blur-md shadow-lg p-1.5 transition-transform duration-200 z-50'>
      {navItems.map(({ page, icon: Icon, label }) => {
        const active = currentPage === page
        return (
          <button
            key={page}
            onClick={() => navigate(page)}
            className={cn(
              'flex-1 flex flex-col justify-center items-center gap-1 group p-2 rounded-xl transition-all duration-300 relative',
              active ? 'text-primary' : 'text-muted-foreground hover:text-foreground active:scale-95'
            )}
            title={label}
          >
            <Icon
              size={20}
              className={cn(
                'transition-all duration-300',
                active ? 'scale-110 stroke-[2.5px]' : 'scale-100 stroke-2 opacity-60 group-hover:opacity-100 group-hover:scale-110'
              )}
            />
            {active && (
              <div className='absolute bottom-1 w-1 h-1 rounded-full bg-primary animate-in zoom-in duration-300' />
            )}
          </button>
        )
      })}
    </nav>
  )
}

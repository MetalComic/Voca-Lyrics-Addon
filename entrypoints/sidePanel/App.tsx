/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { PAGE } from './types'
import { HomePage } from './pages/HomePage'
import { HistoryPage } from './pages/HistoryPage'
import { SettingsPage } from './pages/SettingsPage'
import { LyricsPage } from './pages/LyricsPage'
import { useNavigationStore } from './store/navigationStore'
import { useSettingsStore } from './settings/store'
import { useEffect, useRef } from 'react'

export function App () {
  const currentPage = useNavigationStore(state => state.currentPage)
  const initialSearch = useRef(false)
  const { theme, accentTheme } = useSettingsStore()

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accentTheme)
  }, [accentTheme])

  useEffect(() => {
    const applyTheme = (currentTheme: string) => {
      const isDark = currentTheme === 'dark' ||
        (currentTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    applyTheme(theme)

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => applyTheme('system')
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [theme])

  const pages = {
    [PAGE.HOME]: HomePage,
    [PAGE.HISTORY]: HistoryPage,
    [PAGE.SETTINGS]: SettingsPage,
    [PAGE.LYRICS]: LyricsPage
  }

  const CurrentPageComponent = pages[currentPage]

  return (
    <>
      <CurrentPageComponent
        initialSearch={initialSearch}
      />
    </>
  )
}

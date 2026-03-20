/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { useEffect } from 'react'

export function useEscKey (callback: () => void) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        callback()
      }
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [])
}

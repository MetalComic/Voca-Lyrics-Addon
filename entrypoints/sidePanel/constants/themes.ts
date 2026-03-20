import { Palette, Sparkles, Moon, PlayCircle } from 'lucide-react'

export const THEME_ACCENTS = [
  { id: 'classic', icon: Palette, label: 'Clásico', colorClass: 'bg-neutral-800 dark:bg-neutral-200' },
  { id: 'orange', icon: Sparkles, label: 'Naranja', colorClass: 'bg-[#ff7b00]' },
  { id: 'vibrant', icon: Moon, label: 'Magenta', colorClass: 'bg-[#e62e7a]' },
  { id: 'voca', icon: PlayCircle, label: 'Azul Voca', colorClass: 'bg-[#0047ab]' }
] as const

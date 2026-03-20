/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Settings2, Sparkles, Sun, Moon, Monitor, AlignLeft, AlignCenter, AlignRight, CloudOff as Blur, PlayCircle, Palette, Music2, Timer, Image as ImageIcon } from 'lucide-react'
import { JSX, useState } from 'react'
import { useSettingsStore } from '../../settings/store'
import type { Theme, LyricsAlignment, LyricsBackground, LyricsFontSize } from '../../settings/types'
import { Toggle } from '../ui/Toggle'
import { BaseModal } from './BaseModal'
import { SegmentedControl } from '../ui/SegmentedControl'
import { ColorThemePicker } from '../ui/ColorThemePicker'
import { BackgroundSelector } from '../ui/BackgroundSelector'
import { THEME_ACCENTS } from '../../constants/themes'
import { cn } from '@/lib/utils'

interface OptionsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function OptionsModal ({ isOpen, onClose }: OptionsModalProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<'settings' | 'lyrics'>('lyrics')

  const {
    theme, setTheme,
    lyricsAlignment, setLyricsAlignment,
    lyricsBlur, toggleLyricsBlur,
    lyricsAnimation, toggleLyricsAnimation,
    accentTheme, setAccentTheme,
    lyricsBackground, setLyricsBackground,
    lyricsFontSize, setLyricsFontSize,
    lyricsSynced, toggleLyricsSynced
  } = useSettingsStore()

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      className='h-[70%] overflow-y-auto relative rounded-b-none sm:rounded-[40px]'
      classContainer='items-end sm:items-center'
    >
      {/* Tab Header */}
      <div className='flex items-center justify-between px-6 pt-6 pb-2 sticky top-0 z-10 bg-background shadow-sm'>
        <div className='flex bg-secondary/30 p-1 rounded-2xl'>
          <button
            onClick={() => setActiveTab('lyrics')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-[background-color,color,box-shadow] duration-300',
              activeTab === 'lyrics' ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Sparkles size={14} />
            Letras
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter transition-[background-color,color,box-shadow] duration-300',
              activeTab === 'settings' ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Settings2 size={14} />
            General
          </button>
        </div>
        <button onClick={onClose} className='p-2 hover:bg-secondary rounded-full border border-transparent hover:border-border/50 transition-colors'>
          <span className='sr-only'>Cerrar</span>
          <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M18 6 6 18' /><path d='m6 6 12 12' /></svg>
        </button>
      </div>

      {/* Content with subtle background glow */}
      <div className='px-6 py-4 space-y-6 pb-10 relative overflow-hidden'>
        <div className='absolute inset-0 bg-primary/5 blur-3xl -z-10' />
        {activeTab === 'settings'
          ? (
            <div className='space-y-6'>
              <section>
                <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4 px-1'>Apariencia</h4>
                <SegmentedControl
                  value={theme}
                  onChange={(val: string) => setTheme(val as Theme)}
                  options={[
                    { id: 'light', icon: Sun, label: 'Claro' },
                    { id: 'dark', icon: Moon, label: 'Oscuro' },
                    { id: 'system', icon: Monitor, label: 'Sistema' }
                  ]}
                />
              </section>

              <section>
                <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4 px-1'>Acento de Marca</h4>
                <ColorThemePicker
                  value={accentTheme}
                  onChange={(val: string) => setAccentTheme(val as any)}
                  options={[...THEME_ACCENTS]}
                />
              </section>
            </div>
            )
          : (
            <div className='space-y-6'>
              <div className='grid grid-cols-2 gap-6'>
                <section>
                  <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4 px-1'>Alineación</h4>
                  <SegmentedControl
                    value={lyricsAlignment}
                    onChange={(val: string) => setLyricsAlignment(val as LyricsAlignment)}
                    options={[
                      { id: 'left', icon: AlignLeft },
                      { id: 'center', icon: AlignCenter },
                      { id: 'right', icon: AlignRight }
                    ]}
                  />
                </section>

                <section>
                  <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4 px-1'>Tamaño</h4>
                  <SegmentedControl
                    value={lyricsFontSize}
                    onChange={(val: string) => setLyricsFontSize(val as LyricsFontSize)}
                    options={[
                      { id: 'small', label: 'S' },
                      { id: 'medium', label: 'M' },
                      { id: 'large', label: 'L' },
                      { id: 'huge', label: 'XL' }
                    ]}
                  />
                </section>
              </div>

              <section>
                <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-4 px-1'>Fondo (Lyrics)</h4>
                <BackgroundSelector
                  value={lyricsBackground}
                  onChange={(val: string) => setLyricsBackground(val as LyricsBackground)}
                  options={[
                    { id: 'simple', icon: Palette, label: 'Simple' },
                    { id: 'album-art', icon: Music2, label: 'Carátula' },
                    { id: 'animated-gradient', icon: Sparkles, label: 'Gradiente' },
                    { id: 'animated-mesh', icon: ImageIcon, label: 'Dinámico' }
                  ]}
                />
              </section>

              <div className='space-y-2'>
                <div className='flex items-center justify-between p-4 bg-secondary/10 rounded-3xl border border-border/30'>
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-background rounded-xl ring-1 ring-border'>
                      <Blur size={16} className='text-muted-foreground' />
                    </div>
                    <span className='text-sm font-bold'>Desenfoque de fondo</span>
                  </div>
                  <Toggle active={lyricsBlur} onClick={toggleLyricsBlur} />
                </div>

                <div className='flex items-center justify-between p-4 bg-secondary/10 rounded-3xl border border-border/30'>
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-background rounded-xl ring-1 ring-border'>
                      <PlayCircle size={16} className='text-muted-foreground' />
                    </div>
                    <span className='text-sm font-bold'>Animaciones suaves</span>
                  </div>
                  <Toggle active={lyricsAnimation} onClick={toggleLyricsAnimation} />
                </div>

                <div className='flex items-center justify-between p-4 bg-secondary/10 rounded-3xl border border-border/30'>
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-background rounded-xl ring-1 ring-border'>
                      <Timer size={16} className='text-muted-foreground' />
                    </div>
                    <span className='text-sm font-bold'>Letra sincronizada</span>
                  </div>
                  <Toggle active={lyricsSynced} onClick={toggleLyricsSynced} />
                </div>
              </div>
            </div>
            )}
      </div>
    </BaseModal>
  )
}

/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Moon, Sun, Monitor, Type, ScrollText, Image as ImageIcon, Languages, Info, Heart, Sparkles, PlayCircle, Palette, Music2, AlignLeft, AlignCenter, AlignRight, CloudOff as Blur, Timer } from 'lucide-react'
import { useState } from 'react'
import { useSettingsStore } from '../settings/store'
import type { FontSize, LyricsBackground, LyricsFontSize, LyricsAlignment } from '../settings/types'
import { NavItem } from '../components/ui/NavItem'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Toggle } from '../components/ui/Toggle'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { BackgroundSelector } from '../components/ui/BackgroundSelector'
import { ColorThemePicker } from '../components/ui/ColorThemePicker'
import { DonationModal } from '../components/modals/DonationModal'
import { PageLayout } from '../components/PageLayout'
import { THEME_ACCENTS } from '../constants/themes'
export function SettingsPage () {
  const [showDonation, setShowDonation] = useState(false)

  const {
    theme, setTheme,
    autoScroll, toggleAutoScroll,
    fontSize, setFontSize,
    showAlbumArt, toggleShowAlbumArt,
    language, setLanguage,
    accentTheme, setAccentTheme,
    lyricsBackground, setLyricsBackground,
    lyricsFontSize, setLyricsFontSize,
    lyricsAlignment, setLyricsAlignment,
    lyricsBlur, toggleLyricsBlur,
    lyricsAnimation, toggleLyricsAnimation,
    lyricsSynced, toggleLyricsSynced
  } = useSettingsStore()

  return (
    <>
      <PageLayout
        header={
          <header className='px-6 py-5 flex items-center justify-between border-b border-border/40 bg-background/60 backdrop-blur-xl sticky top-0 z-20'>
            <div className='flex items-center gap-4'>
              <div>
                <h1 className='text-xl font-black tracking-tight bg-linear-to-r from-foreground to-foreground/60 bg-clip-text text-transparent'>Ajustes</h1>
                <p className='text-xxs text-muted-foreground font-medium uppercase tracking-widest'>Personaliza tu experiencia</p>
              </div>
            </div>
          </header>
        }
      >
        <section className='flex-1 flex flex-col gap-2 overflow-y-auto px-6 py-2 pb-28 scroll-smooth custom-scrollbar'>

          {/* ═══════════════════════ GENERAL ═══════════════════════ */}
          <SectionTitle>Apariencia</SectionTitle>
          <div className='mb-6'>
            <SegmentedControl
              value={theme}
              onChange={(val) => setTheme(val)}
              options={[
                { id: 'light', icon: Sun, label: 'Claro' },
                { id: 'dark', icon: Moon, label: 'Oscuro' },
                { id: 'system', icon: Monitor, label: 'Sistema' }
              ]}
            />
          </div>

          <SectionTitle>Acento de Marca</SectionTitle>
          <div className='mb-6'>
            <ColorThemePicker
              value={accentTheme}
              onChange={(val: string) => setAccentTheme(val as any)}
              options={[...THEME_ACCENTS]}
            />
          </div>

          <SectionTitle>Experiencia</SectionTitle>
          <div className='flex flex-col gap-2 mb-6'>
            <NavItem
              icon={Type}
              label='Tamaño de fuente'
              value={fontSize}
              onClick={() => {
                const next: Record<FontSize, FontSize> = { small: 'medium', medium: 'large', large: 'small' }
                setFontSize(next[fontSize])
              }}
            />
            <NavItem icon={ScrollText} label='Desplazamiento automático' onClick={toggleAutoScroll}>
              <Toggle active={autoScroll} onClick={toggleAutoScroll} />
            </NavItem>
            <NavItem icon={ImageIcon} label='Mostrar carátulas' onClick={toggleShowAlbumArt}>
              <Toggle active={showAlbumArt} onClick={toggleShowAlbumArt} />
            </NavItem>
            <NavItem
              icon={Languages}
              label='Idioma'
              value={language === 'es' ? 'Español' : 'English'}
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            />
          </div>

          {/* ═══════════════════════ LETRAS ═══════════════════════ */}
          <div className='w-full border-b border-border/60 my-2' />
          <SectionTitle>Personalización de Letras</SectionTitle>

          <div className='grid grid-cols-2 gap-4 mb-4'>
            <div>
              <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-3 px-1'>Alineación</h4>
              <SegmentedControl
                value={lyricsAlignment}
                onChange={(val: string) => setLyricsAlignment(val as LyricsAlignment)}
                options={[
                  { id: 'left', icon: AlignLeft },
                  { id: 'center', icon: AlignCenter },
                  { id: 'right', icon: AlignRight }
                ]}
                size='sm'
              />
            </div>
            <div>
              <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-3 px-1'>Tamaño</h4>
              <SegmentedControl
                value={lyricsFontSize}
                onChange={(val: string) => setLyricsFontSize(val as LyricsFontSize)}
                options={[
                  { id: 'small', label: 'S' },
                  { id: 'medium', label: 'M' },
                  { id: 'large', label: 'L' },
                  { id: 'huge', label: 'XL' }
                ]}
                size='sm'
              />
            </div>
          </div>

          <div className='mb-4'>
            <h4 className='text-xxs font-black uppercase tracking-[0.2em] text-muted-foreground mb-3 px-1'>Fondo (Lyrics)</h4>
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
          </div>

          <div className='flex flex-col gap-2 mb-6'>
            <NavItem icon={Timer} label='Letra sincronizada' onClick={toggleLyricsSynced}>
              <Toggle active={lyricsSynced} onClick={toggleLyricsSynced} />
            </NavItem>
            <NavItem icon={Blur} label='Desenfoque de fondo' onClick={toggleLyricsBlur}>
              <Toggle active={lyricsBlur} onClick={toggleLyricsBlur} />
            </NavItem>
            <NavItem icon={PlayCircle} label='Animaciones suaves' onClick={toggleLyricsAnimation}>
              <Toggle active={lyricsAnimation} onClick={toggleLyricsAnimation} />
            </NavItem>
          </div>

          {/* ═══════════════════════ ABOUT & SUPPORT ═══════════════════════ */}
          <div className='w-full border-b border-border/60 my-2' />
          <SectionTitle>Acerca de</SectionTitle>
          <div className='p-6 bg-linear-to-br from-primary/10 via-background to-secondary/20 rounded-[2.5rem] border border-primary/5 overflow-hidden relative group shadow-inner min-h-fit'>
            <div className='absolute -right-8 -top-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700' />
            <div className='relative z-10'>
              <div className='flex items-center gap-4 mb-3'>
                <div className='w-12 h-12 bg-primary flex items-center justify-center rounded-[1.25rem] text-primary-foreground shadow-2xl shadow-primary/40 rotate-3 group-hover:rotate-0 transition-transform duration-500'>
                  <Info size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className='font-black text-base tracking-tight'>Voca Lyrics</h4>
                  <div className='flex items-center gap-2'>
                    <span className='px-1.5 py-0.5 bg-primary/10 text-primary text-nano font-black rounded-md uppercase tracking-tighter'>Stable</span>
                    <span className='text-xxs text-muted-foreground font-bold'>v1.0.0</span>
                  </div>
                </div>
              </div>
              <p className='text-xs text-muted-foreground/80 leading-relaxed mb-6 font-medium'>
                Sincroniza tu mundo musical con letras en tiempo real. Una experiencia auditiva elevada.
              </p>
              <div className='flex justify-between items-center'>
                <div className='flex flex-col'>
                  <span className='text-nano font-black text-muted-foreground uppercase tracking-widest'>Desarrollador</span>
                  <span className='text-xxs font-bold text-foreground'>MetalComic</span>
                </div>
                <button className='px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-xxs font-black uppercase tracking-tighter hover:bg-secondary/80 transition-colors shadow-lg'>
                  Changelog
                </button>
              </div>
            </div>
          </div>

          <SectionTitle>Apoyo</SectionTitle>
          <button
            onClick={() => setShowDonation(true)}
            className='w-full p-6 bg-linear-to-r from-primary to-primary/80 rounded-[2.5rem] text-primary-foreground shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-[transform,colors,shadow] duration-300 text-left relative overflow-hidden group min-h-fit'
          >
            <div className='absolute -right-4 -top-4 w-24 h-24 bg-primary-foreground/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700' />
            <div className='flex items-center gap-4'>
              <div className='p-3 bg-primary-foreground/20 rounded-2xl'>
                <Heart size={20} fill='currentColor' />
              </div>
              <div>
                <h4 className='font-black text-sm uppercase tracking-tight italic'>Apoya el proyecto</h4>
                <p className='text-xxs opacity-80 font-bold'>Ayúdame a mantener Voca Lyrics vivo</p>
              </div>
            </div>
          </button>

          <div className='pt-12 pb-6 flex flex-col items-center gap-3'>
            <div className='w-8 h-1 rounded-full bg-linear-to-r from-transparent via-border to-transparent' />
          </div>
        </section>
      </PageLayout>
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </>
  )
}

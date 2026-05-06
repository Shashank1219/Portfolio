import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navIds, siteMeta } from '../constants/data'
import { useI18n } from '../hooks/useI18n'
import { useTheme } from '../hooks/useTheme'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { t, locale, setLocale } = useI18n()
  const { theme, toggleTheme } = useTheme()

  const linkClass =
    'inline-flex origin-center rounded-md px-2 py-1 text-sm font-medium outline-none transition-transform duration-200 hover:scale-110 focus-visible:ring-2 md:text-[15px]'
  const linkStyle = { color: 'var(--color-text)', outlineColor: 'var(--color-text-accent)' }

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <header
      className="fixed top-0 z-50 w-full border-b backdrop-blur-md"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 88%, transparent)',
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToId('home')}
          className="min-w-0 shrink-0 text-left text-lg font-semibold tracking-tight transition hover:opacity-85"
          style={{ color: 'var(--color-text)' }}
          aria-label={`${t('nav.home')} — ${siteMeta.fullName}`}
        >
          <span className="truncate">{siteMeta.fullName}</span>
        </button>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:gap-6 md:flex"
          aria-label="Primary"
        >
          {navIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToId(id)}
              className={linkClass}
              style={linkStyle}
            >
              {t(`nav.${id}`)}
            </button>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex md:gap-2">
          <span className="sr-only" id="lang-label-desktop">
            {t('lang.label')}
          </span>
          <div
            className="flex rounded-lg border p-0.5"
            style={{ borderColor: 'var(--color-border)' }}
            role="group"
            aria-labelledby="lang-label-desktop"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              className="rounded-md px-2.5 py-1 text-xs font-semibold transition"
              style={{
                backgroundColor: locale === 'en' ? 'var(--color-surface-elevated)' : 'transparent',
                color: 'var(--color-text)',
              }}
              aria-pressed={locale === 'en'}
              aria-label={t('lang.en')}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('de')}
              className="rounded-md px-2.5 py-1 text-xs font-semibold transition"
              style={{
                backgroundColor: locale === 'de' ? 'var(--color-surface-elevated)' : 'transparent',
                color: 'var(--color-text)',
              }}
              aria-pressed={locale === 'de'}
              aria-label={t('lang.de')}
            >
              DE
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-lg border p-2 transition hover:opacity-90"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-text)',
            }}
            aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border p-2 backdrop-blur-md transition md:hidden"
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text)',
          }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t md:hidden"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'color-mix(in srgb, var(--color-surface) 95%, transparent)',
            }}
            id="mobile-menu"
          >
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3" style={{ borderColor: 'var(--color-border)' }}>
              <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('lang.label')}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className="rounded-md border px-3 py-1 text-sm font-semibold"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: locale === 'en' ? 'var(--color-surface-elevated)' : 'transparent',
                    color: 'var(--color-text)',
                  }}
                  aria-pressed={locale === 'en'}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('de')}
                  className="rounded-md border px-3 py-1 text-sm font-semibold"
                  style={{
                    borderColor: 'var(--color-border)',
                    backgroundColor: locale === 'de' ? 'var(--color-surface-elevated)' : 'transparent',
                    color: 'var(--color-text)',
                  }}
                  aria-pressed={locale === 'de'}
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center justify-center rounded-md border p-2"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                  aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile primary">
              {navIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToId(id)}
                  className="rounded-lg px-3 py-3 text-left text-base font-medium transition hover:opacity-90"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t(`nav.${id}`)}
                </button>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

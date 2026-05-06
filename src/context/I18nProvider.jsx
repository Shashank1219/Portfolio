import { useCallback, useEffect, useMemo, useState } from 'react'
import { translations } from '../constants/translations'
import { I18nContext } from './i18n-context.js'

const STORAGE_KEY = 'portfolio-locale'

function getByPath(obj, path) {
  if (!obj || !path) return undefined
  const parts = path.split('.')
  let cur = obj
  for (const p of parts) {
    if (cur == null) return undefined
    cur = cur[p]
  }
  return cur
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'de' || stored === 'en') return stored
    return 'en'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale)
    document.documentElement.lang = locale === 'de' ? 'de' : 'en'
  }, [locale])

  const setLocale = useCallback((next) => {
    setLocaleState(next === 'de' ? 'de' : 'en')
  }, [])

  const t = useCallback(
    (path, fallback = '') => {
      const bundle = translations[locale]
      const val = getByPath(bundle, path)
      if (val !== undefined && val !== null) return val
      const enVal = getByPath(translations.en, path)
      if (enVal !== undefined && enVal !== null) return enVal
      return fallback || path
    },
    [locale],
  )

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
    }),
    [locale, setLocale, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

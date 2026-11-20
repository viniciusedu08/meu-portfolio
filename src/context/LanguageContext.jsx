import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations.js'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'portfolio-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'pt' ? saved : 'pt'
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo(() => {
    const dict = translations[lang]
    // Helper para buscar chaves aninhadas via "a.b.c"
    const t = (path) =>
      path.split('.').reduce((acc, key) => (acc && acc[key] != null ? acc[key] : path), dict)

    return {
      lang,
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt')),
      t,
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage deve ser usado dentro de LanguageProvider')
  return ctx
}

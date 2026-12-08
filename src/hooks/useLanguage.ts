import { useEffect, useState } from 'react'
import type { Lang } from '../data'

const STORAGE_KEY = 'lang'

// Початкова мова: збережений вибір, інакше мова браузера (українська, інакше англійська)
function getInitialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'uk' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  // Атрибут lang на <html> потрібен скрінрідерам і пошуковикам
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function toggleLang() {
    const next = lang === 'uk' ? 'en' : 'uk'
    localStorage.setItem(STORAGE_KEY, next)
    setLang(next)
  }

  return { lang, toggleLang }
}

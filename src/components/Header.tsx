import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, profile, ui, type Lang } from '../data'
import type { Theme } from '../hooks/useTheme'

type HeaderProps = {
  lang: Lang
  theme: Theme
  onToggleLang: () => void
  onToggleTheme: () => void
}

// Спільні класи для круглих кнопок-іконок
const iconButton =
  'inline-flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-sm font-medium ' +
  'text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ' +
  'dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white'

export default function Header({ lang, theme, onToggleLang, onToggleTheme }: HeaderProps) {
  // Чи відкрите меню на телефоні
  const [menuOpen, setMenuOpen] = useState(false)

  const links = navItems.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        onClick={() => setMenuOpen(false)}
        className="block py-2 text-neutral-600 transition-colors hover:text-teal-700 dark:text-neutral-300 dark:hover:text-teal-300"
      >
        {item.label[lang]}
      </a>
    </li>
  ))

  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name[lang]}
        </a>

        <nav aria-label={ui.mainNav[lang]} className="hidden md:block">
          <ul className="flex gap-8 text-sm">{links}</ul>
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" onClick={onToggleLang} aria-label={ui.switchLang[lang]} className={iconButton}>
            {lang === 'uk' ? 'EN' : 'UA'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.themeToLight[lang] : ui.themeToDark[lang]}
            className={iconButton}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          {/* Кнопка меню видима лише на телефоні */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? ui.closeMenu[lang] : ui.openMenu[lang]}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`${iconButton} md:hidden`}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={ui.mainNav[lang]} className="border-t border-neutral-200 px-6 py-4 md:hidden dark:border-neutral-800">
          <ul className="text-base">{links}</ul>
        </nav>
      )}
    </header>
  )
}

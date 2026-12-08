import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contacts from './sections/Contacts'
import Footer from './components/Footer'
import { useLanguage } from './hooks/useLanguage'
import { useTheme } from './hooks/useTheme'
import { ui } from './data'

export default function App() {
  const { lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      {/* Посилання для користувачів клавіатури: видиме лише при фокусі */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-md focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skipToContent[lang]}
      </a>

      <Header lang={lang} theme={theme} onToggleLang={toggleLang} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero lang={lang} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Projects lang={lang} />
        <Education lang={lang} />
        <Contacts lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  )
}

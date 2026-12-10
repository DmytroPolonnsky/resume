import { ArrowRight, Download, Mail } from 'lucide-react'
import { heroButtons, profile, type Lang } from '../data'
import { revealClasses, useReveal } from '../hooks/useReveal'

// Спільні класи для обох кнопок
const buttonBase =
  'inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium transition-colors'

export default function Hero({ lang }: { lang: Lang }) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-6">
      {/* Висота екрана мінус висота шапки (4rem) */}
      <div
        ref={ref}
        className={`flex min-h-[calc(100svh-4rem)] flex-col-reverse items-start justify-center gap-10 py-16 md:flex-row md:items-center md:justify-between ${revealClasses(visible)}`}
      >
        <div className="max-w-2xl">
          <h1 id="hero-title" className="text-5xl font-semibold tracking-tight md:text-7xl">
            {profile.name[lang]}
          </h1>

          <p className="mt-4 text-xl font-medium text-teal-700 md:text-2xl dark:text-teal-300">
            {profile.role[lang]}
          </p>

          <p className="mt-6 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
            {profile.tagline[lang]}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className={`${buttonBase} bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-neutral-950 dark:hover:bg-teal-200`}
            >
              {heroButtons.projects[lang]}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contacts"
              className={`${buttonBase} border border-neutral-300 hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-neutral-100`}
            >
              {heroButtons.contacts[lang]}
              <Mail size={18} aria-hidden="true" />
            </a>
            {/* download: браузер зберігає файл, а не відкриває його. Файл тією мовою, що й сайт */}
            <a
              href={profile.cvFile[lang]}
              download
              className={`${buttonBase} border border-neutral-300 hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-neutral-100`}
            >
              {heroButtons.cv[lang]}
              <Download size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <img
          src={profile.photo}
          alt={profile.photoAlt[lang]}
          width={400}
          height={400}
          className="h-40 w-40 shrink-0 rounded-full object-cover ring-1 ring-neutral-200 md:h-72 md:w-72 dark:ring-neutral-800"
        />
      </div>
    </section>
  )
}

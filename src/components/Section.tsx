import type { ReactNode } from 'react'
import { revealClasses, useReveal } from '../hooks/useReveal'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

// Спільна обгортка для всіх секцій після головного екрана:
// однакові відступи, великий заголовок і поява при скролі
export default function Section({ id, title, children }: SectionProps) {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-title`}
      className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${revealClasses(visible)}`}
    >
      <h2 id={`${id}-title`} className="mb-12 text-4xl font-semibold tracking-tight md:text-6xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

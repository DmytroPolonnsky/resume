import Section from '../components/Section'
import { about, type Lang } from '../data'

export default function About({ lang }: { lang: Lang }) {
  return (
    <Section id="about" title={about.title[lang]}>
      {/* max-w-3xl обмежує довжину рядка, щоб текст було зручно читати */}
      <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-neutral-700 md:text-xl dark:text-neutral-300">
        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph[lang]}</p>
        ))}
      </div>
    </Section>
  )
}

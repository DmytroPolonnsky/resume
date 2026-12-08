import Section from '../components/Section'
import { education, type Lang } from '../data'

export default function Education({ lang }: { lang: Lang }) {
  return (
    <Section id="education" title={education.title[lang]}>
      <ul className="max-w-4xl">
        {education.items.map((item, index) => (
          // На телефоні роки над назвою, на комп'ютері — окремою колонкою ліворуч
          <li
            key={index}
            className="grid gap-2 border-t border-neutral-200 py-8 md:grid-cols-[12rem_1fr] md:gap-8 dark:border-neutral-800"
          >
            <p className="text-base text-neutral-500 tabular-nums dark:text-neutral-400">{item.years}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{item.place[lang]}</h3>
              <p className="mt-2 text-lg text-neutral-700 dark:text-neutral-300">{item.field[lang]}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

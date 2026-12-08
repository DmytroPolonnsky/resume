import Section from '../components/Section'
import { skills, type Lang } from '../data'

export default function Skills({ lang }: { lang: Lang }) {
  return (
    <Section id="skills" title={skills.title[lang]}>
      {/* На телефоні групи одна під одною, на комп'ютері — у три колонки */}
      <div className="grid gap-12 md:grid-cols-3">
        {skills.groups.map((group) => (
          <div key={group.title.en}>
            <h3 className="mb-4 text-sm font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              {group.title[lang]}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-neutral-300 px-4 py-1.5 text-base dark:border-neutral-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

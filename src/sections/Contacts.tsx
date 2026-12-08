import { ArrowUpRight, Mail } from 'lucide-react'
import Section from '../components/Section'
import { contacts, ui, type ContactItem, type Lang } from '../data'

// Вміст одного контакту: посилання, якщо href заповнений, інакше просто текст
function ContactValue({ item, lang }: { item: ContactItem; lang: Lang }) {
  if (!item.href) {
    return <span>{item.value}</span>
  }

  // Email відкривається поштовою програмою, решта — у новій вкладці
  if (item.isEmail) {
    return (
      <a href={item.href} className="inline-flex items-center gap-3 text-teal-700 underline-offset-4 hover:underline dark:text-teal-300">
        {item.value}
        <Mail size={20} aria-hidden="true" />
      </a>
    )
  }

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 text-teal-700 underline-offset-4 hover:underline dark:text-teal-300"
    >
      {item.value}
      <ArrowUpRight size={20} aria-hidden="true" />
      <span className="sr-only"> {ui.newTab[lang]}</span>
    </a>
  )
}

export default function Contacts({ lang }: { lang: Lang }) {
  return (
    <Section id="contacts" title={contacts.title[lang]}>
      <p className="max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl dark:text-neutral-300">
        {contacts.intro[lang]}
      </p>

      {/* <dl> — список «назва: значення», якраз для контактів */}
      <dl className="mt-12 max-w-4xl">
        {contacts.items.map((item) => (
          <div
            key={item.label.en}
            className="grid gap-1 border-t border-neutral-200 py-6 md:grid-cols-[12rem_1fr] md:gap-8 dark:border-neutral-800"
          >
            <dt className="text-base text-neutral-500 dark:text-neutral-400">{item.label[lang]}</dt>
            <dd className="text-lg font-medium break-words md:text-xl">
              <ContactValue item={item} lang={lang} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

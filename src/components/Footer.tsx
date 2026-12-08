import { footer, type Lang } from '../data'

export default function Footer({ lang }: { lang: Lang }) {
  // Поточний рік рахується автоматично
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-neutral-500 dark:text-neutral-400">
        © {year} {footer.text[lang]}
      </div>
    </footer>
  )
}

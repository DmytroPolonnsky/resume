import { Code, ExternalLink } from 'lucide-react'
import { projectsSection, ui, type Lang, type Project } from '../data'

type ProjectCardProps = {
  project: Project
  lang: Lang
}

const linkClasses =
  'inline-flex items-center gap-2 font-medium text-teal-700 underline-offset-4 hover:underline dark:text-teal-300'

export default function ProjectCard({ project, lang }: ProjectCardProps) {
  // Підказка для скрінрідера, що посилання відкриється в новій вкладці
  const newTabHint = <span className="sr-only"> {ui.newTab[lang]}</span>

  return (
    <article className="flex flex-col">
      <img
        src={project.screenshot}
        alt={`${projectsSection.screenshotAlt[lang]}: ${project.title}`}
        width={1280}
        height={800}
        loading="lazy"
        className="aspect-[16/10] w-full rounded-xl border border-neutral-200 object-cover dark:border-neutral-800"
      />

      <h3 className="mt-6 text-2xl font-semibold tracking-tight">{project.title}</h3>

      <p className="mt-3 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
        {project.description[lang]}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* Посилання показуємо лише якщо вони заповнені в data.ts */}
      <div className="mt-6 flex gap-6">
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>
            <ExternalLink size={18} aria-hidden="true" />
            {projectsSection.demo[lang]}
            {newTabHint}
          </a>
        )}
        {project.codeUrl && (
          <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>
            <Code size={18} aria-hidden="true" />
            {projectsSection.code[lang]}
            {newTabHint}
          </a>
        )}
      </div>
    </article>
  )
}

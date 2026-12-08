import ProjectCard from '../components/ProjectCard'
import Section from '../components/Section'
import { projects, projectsSection, type Lang } from '../data'

export default function Projects({ lang }: { lang: Lang }) {
  return (
    <Section id="projects" title={projectsSection.title[lang]}>
      {/* На телефоні картки одна під одною, на комп'ютері — по дві в рядку */}
      <div className="grid gap-16 md:grid-cols-2 md:gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} lang={lang} />
        ))}
      </div>
    </Section>
  )
}

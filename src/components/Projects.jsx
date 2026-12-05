import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" sub="Move your cursor over a card.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
      </div>
    </Section>
  )
}

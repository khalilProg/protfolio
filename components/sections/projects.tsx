import { SectionContainer } from "@/components/page-layout"
import { ProjectCard } from "@/components/projects/project-card"
import { SectionHeading } from "@/components/section-heading"
import { projects } from "@/lib/data"

export function Projects() {
  const orderedProjects = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

  return (
    <SectionContainer id="projects">
      <SectionHeading
        id="projects"
        title="Selected work"
        description="Full-stack platforms, dashboards, and tools for working with data."
        split
      />
      {orderedProjects.length ? (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:gap-y-14">
          {orderedProjects.map((project) => (
            <li key={project.id} className={project.featured ? "sm:col-span-2" : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">There are no projects to show yet.</p>
      )}
    </SectionContainer>
  )
}

import { SkillBadge } from "@/components/skill-badge"

export function ProjectTechnologies({ technologies }: { technologies: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {technologies.map((technology) => <li key={technology}><SkillBadge>{technology}</SkillBadge></li>)}
    </ul>
  )
}

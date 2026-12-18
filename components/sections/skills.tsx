import { Boxes, CodeXml, Database, Layers, Server, TerminalSquare, UsersRound, Workflow, type LucideIcon } from "lucide-react"
import { SectionContainer } from "@/components/page-layout"
import { SectionHeading } from "@/components/section-heading"
import { SkillBadge } from "@/components/skill-badge"
import { skillCategories } from "@/lib/data"

const icons: Partial<Record<string, LucideIcon>> = {
  "Programming Languages": CodeXml,
  Frontend: Layers,
  Backend: Server,
  Databases: Database,
  Systems: TerminalSquare,
  "Engineering Practices": Workflow,
  "Professional Skills": UsersRound,
}

export function Skills() {
  const ordered = [...skillCategories].sort((a, b) => Number(b.title === "Systems") - Number(a.title === "Systems"))

  return (
    <SectionContainer id="skills">
      <div className="grid items-start gap-4 md:grid-cols-[0.62fr_1fr] md:gap-12 lg:gap-20">
        <SectionHeading id="skills" title="Tools of the trade" description="Languages, tools, and practices I use to build software and work with teams." />
        <div className="divide-y divide-border border-y border-border">
          {ordered.map(({ title, skills }) => {
            const Icon = icons[title] ?? Boxes
            return (
              <div key={title} className="grid gap-3 py-4 sm:grid-cols-[11rem_1fr] sm:items-center">
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-semibold">
                  <Icon className="size-4 shrink-0 text-signal" aria-hidden="true" /> {title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => <li key={skill}><SkillBadge>{skill}</SkillBadge></li>)}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}

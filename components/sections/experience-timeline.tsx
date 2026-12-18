import type { ReactNode } from "react"
import { SectionContainer } from "@/components/page-layout"
import { SectionHeading } from "@/components/section-heading"
import { SkillBadge } from "@/components/skill-badge"
import { education, experiences, formatDate, type Experience } from "@/lib/data"

function Timeline({ children }: { children: ReactNode }) {
  return <ol className="divide-y divide-border border-y border-border">{children}</ol>
}

function TimelineEntry({
  period,
  title,
  organization,
  children,
  technologies,
}: {
  period: ReactNode
  title: string
  organization: string
  children?: ReactNode
  technologies?: string[]
}) {
  return (
    <li className="grid gap-2 py-6 md:grid-cols-[minmax(10rem,0.28fr)_1fr] md:gap-8">
      <p className="font-mono text-sm leading-7 text-signal">{period}</p>
      <div>
        <h3 className="text-pretty font-heading text-xl leading-tight font-semibold">{title}</h3>
        <p className="mt-1.5 leading-relaxed text-muted-foreground">{organization}</p>
        {children}
        {Boolean(technologies?.length) && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {technologies?.map((technology) => <li key={technology}><SkillBadge>{technology}</SkillBadge></li>)}
          </ul>
        )}
      </div>
    </li>
  )
}

function ExperienceCard({ experience }: { experience: Experience }) {
  const { organization, position, startDate, endDate, location, description, responsibilities, achievements, technologies } = experience

  return (
    <TimelineEntry
      period={
        <>
          <time dateTime={startDate} className="whitespace-nowrap">{formatDate(startDate)}</time>
          {" – "}
          {endDate ? <time dateTime={endDate} className="whitespace-nowrap">{formatDate(endDate)}</time> : "Present"}
        </>
      }
      title={position}
      organization={location ? `${organization}, ${location}` : organization}
      technologies={technologies}
    >
      {description && <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{description}</p>}
      {[{ heading: "Responsibilities", items: responsibilities }, { heading: "Achievements", items: achievements }].map(({ heading, items }) => items?.length ? (
        <div key={heading} className="mt-4">
          <h4 className="font-semibold">{heading}</h4>
          <ul className="mt-1 list-disc space-y-1 ps-5 text-muted-foreground">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ) : null)}
    </TimelineEntry>
  )
}

export function Education() {
  return (
    <SectionContainer id="education" className="bg-card">
      <SectionHeading id="education" title="Academic background" />
      <Timeline>
        {education.map(({ institution, degree, period, highlights }) => (
          <TimelineEntry key={institution} period={period} title={degree} organization={institution} technologies={highlights} />
        ))}
      </Timeline>
    </SectionContainer>
  )
}

export function ExperienceTimeline() {
  if (!experiences.length) return null

  const orderedExperiences = [...experiences].sort((a, b) => b.startDate.localeCompare(a.startDate))
  return (
    <SectionContainer id="experience">
      <SectionHeading id="experience" title="Professional experience" />
      <Timeline>
        {orderedExperiences.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}
      </Timeline>
    </SectionContainer>
  )
}

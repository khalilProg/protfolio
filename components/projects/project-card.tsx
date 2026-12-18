import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Plus } from "lucide-react"
import { Github } from "@/components/icons"
import { ProjectTechnologies } from "@/components/projects/project-technologies"
import type { Project } from "@/lib/data"
import { cn } from "@/lib/utils"

export function ProjectCard({ project }: { project: Project }) {
  const preview = project.images[0]
  const href = `/projects/${project.slug}`
  const disclosure = project.featuresHeading ?? (project.features?.length
    ? (project.technologies.length ? "Stack and capabilities" : "Capabilities")
    : "Technology stack")

  return (
    <article className={cn("case-preview", project.featured && "case-preview-featured", !preview && "case-preview-no-image border-t border-border pt-5")}>
      {preview && (
        <Link href={href} aria-label={`Open ${project.title} case study`} className="case-preview-image" style={{ aspectRatio: preview.aspectRatio }}>
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes={project.featured ? "(max-width: 927px) 90vw, (max-width: 1279px) 55vw, 710px" : "(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 575px"}
            className="object-cover object-top"
          />
          <span className="case-preview-arrow"><ArrowUpRight aria-hidden="true" className="size-5" /></span>
        </Link>
      )}

      <div className="case-preview-copy">
        {(project.category || project.featured) && (
          <div className="case-preview-meta mb-3">
            {project.category && <span>{project.category}</span>}
            {project.featured && <span className="text-primary">Featured case study</span>}
          </div>
        )}
        <h3 className="font-heading leading-none font-bold tracking-tight">{project.title}</h3>
        {project.subtitle && <p className="mt-3 font-medium">{project.subtitle}</p>}
        {project.description && <p className="mt-3 max-w-prose text-pretty leading-relaxed text-muted-foreground">{project.description}</p>}

        {(project.technologies.length > 0 || Boolean(project.features?.length)) && (
          <details className="project-disclosure">
            <summary>
              {disclosure}
              <Plus aria-hidden="true" className="size-4" />
            </summary>
            <div className="pb-4">
              {project.technologies.length > 0 && <ProjectTechnologies technologies={project.technologies} />}
              {!!project.features?.length && (
                <ul className="mt-4 grid list-disc gap-x-4 gap-y-1 ps-5 text-sm leading-relaxed text-muted-foreground marker:text-signal sm:grid-cols-2">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              )}
            </div>
          </details>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link aria-label={`View project: ${project.title}`} href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline decoration-transparent underline-offset-4 hover:decoration-current">
            Read case study <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Github className="size-4" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

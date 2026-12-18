import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Github } from "@/components/icons"
import { ProjectTechnologies } from "@/components/projects/project-technologies"
import { buttonClass } from "@/components/ui/button"
import { formatDate, projects, type Project } from "@/lib/data"

export function ProjectDetails({ project }: { project: Project }) {
  const relatedProjects = projects.filter(({ id }) => id !== project.id)

  const hasOverview = project.description || project.detailedDescription
  const hasDetails = project.technologies.length > 0 || project.features?.length || project.github || project.demo

  return (
    <article>
      <header className="project-masthead">
        <div className="page-width">
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>
          <div className="mt-7 grid items-end gap-5 md:mt-10 md:grid-cols-[1fr_0.55fr] md:gap-10">
            <div>
              <h1 className="section-title max-w-[15ch]">{project.title}</h1>
              {project.subtitle && <p className="mt-3 font-heading text-xl font-semibold text-signal sm:text-2xl">{project.subtitle}</p>}
            </div>
            {(project.category || project.date) && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-sm font-medium text-muted-foreground">
                {project.category && <p>{project.category}</p>}
                {project.date && <time dateTime={project.date}>{formatDate(project.date)}</time>}
              </div>
            )}
          </div>
        </div>
      </header>

      {(project.images.length > 0 || hasOverview || hasDetails) && (
        <div className="page-width grid items-start gap-8 py-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14 lg:py-13">
          <div className="grid gap-5">
            {project.images.map(({ src, alt, aspectRatio }, index) => (
              <figure key={src}>
                <a href={src} className="case-study-image" style={{ aspectRatio }} aria-label={`Open full-size image: ${alt}`}>
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    preload={index === 0}
                    sizes="(max-width: 767px) 90vw, (max-width: 1279px) 58vw, 700px"
                    className="object-contain"
                  />
                  <span className="case-preview-arrow"><ArrowUpRight aria-hidden="true" className="size-5" /></span>
                </a>
                <figcaption className="mt-2.5 text-sm text-muted-foreground">{alt}</figcaption>
              </figure>
            ))}
            {hasOverview && (
              <div>
                <h2 className="font-heading text-2xl font-bold">Overview</h2>
                {project.description && <p className="mt-3 max-w-prose text-pretty leading-relaxed text-muted-foreground">{project.description}</p>}
                {project.detailedDescription && (
                  <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed text-muted-foreground">{project.detailedDescription}</p>
                )}
              </div>
            )}
          </div>

          {hasDetails && (
            <div className="min-w-0 divide-y divide-border rounded-panel bg-card px-5 sm:px-7">
              {project.technologies.length > 0 && (
                <section aria-labelledby="project-technologies" className="py-6">
                  <h2 id="project-technologies" className="mb-3 font-heading text-xl font-semibold">Technologies</h2>
                  <ProjectTechnologies technologies={project.technologies} />
                </section>
              )}
              {!!project.features?.length && (
                <section aria-labelledby="project-features" className="py-6">
                  <h2 id="project-features" className="font-heading text-xl font-semibold">{project.featuresHeading ?? "Capabilities"}</h2>
                  <ul className="mt-3 list-disc space-y-1.5 ps-5 leading-relaxed text-muted-foreground marker:text-signal">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </section>
              )}
              {(project.github || project.demo) && (
                <div className="flex flex-wrap gap-3 py-6">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className={buttonClass(project.demo ? "outline" : "primary")}>
                      <Github /> View on GitHub <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className={buttonClass()}>
                      Live demo <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!!relatedProjects.length && (
        <nav aria-label="More projects" className="border-t border-border bg-card">
          <div className="page-width py-9 sm:py-12">
            <h2 className="font-heading text-2xl font-bold">More projects</h2>
            <ul className="mt-3 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
              {relatedProjects.map(({ id, slug, title }) => (
                <li key={id}>
                  <Link href={`/projects/${slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    {title} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </article>
  )
}

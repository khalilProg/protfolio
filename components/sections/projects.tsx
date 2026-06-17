"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { ArrowUpRight, Star } from "lucide-react"
import { Github } from "@/components/icons"
import { SectionHeading } from "@/components/section-heading"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { projects, type Project } from "@/lib/data"

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className={project.featured ? "lg:col-span-2" : ""}
    >
      <Card className="group h-full overflow-hidden border-border/60 bg-card/50 p-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
        <div
          className={
            project.featured
              ? "grid md:grid-cols-2"
              : "flex h-full flex-col"
          }
        >
          <div className="relative aspect-[16/10] overflow-hidden border-b border-border/60 md:border-b-0">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
            {project.featured && (
              <Badge className="absolute left-4 top-4 gap-1 bg-primary text-primary-foreground">
                <Star className="size-3" /> Featured Project
              </Badge>
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {project.subtitle}
            </p>
            <h3 className="mt-2 font-heading text-xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {project.features && (
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="rounded-md bg-secondary/70 font-mono text-[11px] font-normal"
                >
                  {t}
                </Badge>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                <Github className="size-4" />
                View on GitHub
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="projects"
          title="Things I've built"
          description="A selection of projects spanning full-stack platforms, dashboards, and developer tooling."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

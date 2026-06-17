"use client"

import { motion } from "motion/react"
import {
  Boxes,
  CodeXml,
  Database,
  Layers,
  Server,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { skillCategories } from "@/lib/data"

const icons: Record<string, LucideIcon> = {
  "Programming Languages": CodeXml,
  Frontend: Layers,
  Backend: Server,
  Databases: Database,
  Systems: TerminalSquare,
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="skills"
          title="Tools & technologies"
          description="The stack I use to build, ship, and operate software."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = icons[category.title] ?? Boxes
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <Card className="group h-full border-border/60 bg-card/50 p-6 transition-colors hover:border-primary/40">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary transition-transform group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-heading text-base font-semibold">
                      {category.title}
                    </h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="rounded-md border border-border/50 bg-secondary/50 font-mono text-xs font-normal transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

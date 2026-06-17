import { GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { education } from "@/lib/data"

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionHeading eyebrow="education" title="Academic background" />

        <div className="relative mt-14 pl-8 md:pl-10">
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-primary via-border to-transparent md:left-[15px]" />

          <div className="space-y-8">
            {education.map((item, i) => (
              <Reveal key={item.institution} delay={i * 0.1}>
                <div className="relative">
                  <span className="absolute -left-8 top-1.5 flex size-6 items-center justify-center rounded-full border border-primary/40 bg-background md:-left-10">
                    <span className="size-2.5 rounded-full bg-primary" />
                  </span>

                  <Card className="border-border/60 bg-card/50 p-6 transition-colors hover:border-primary/40 md:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex items-center gap-2 font-mono text-sm font-medium text-primary">
                        <GraduationCap className="size-4" />
                        {item.degree}
                      </span>
                      <Badge
                        variant="secondary"
                        className="rounded-md font-mono text-xs"
                      >
                        {item.period}
                      </Badge>
                    </div>
                    <h3 className="mt-3 text-pretty font-heading text-lg font-semibold">
                      {item.institution}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <Badge
                          key={h}
                          variant="secondary"
                          className="rounded-md border border-border/50 bg-secondary/50 font-normal text-muted-foreground"
                        >
                          {h}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

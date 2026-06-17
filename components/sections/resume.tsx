import { Download, FileText } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Resume() {
  return (
    <section id="resume" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading
          eyebrow="resume"
          title="My resume"
          description="Download my CV for your records or view it in a new tab."
        />

        <Reveal>
          <Card className="mt-14 overflow-hidden border-border/60 bg-card/50 p-0">
            <div className="flex flex-col items-center p-12 text-center md:p-16">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <FileText className="size-7" />
              </span>
              <div className="mt-6">
                <h3 className="font-heading text-2xl font-bold">
                  Mohamed Khalil Boujemaa
                </h3>
                <p className="mt-2 font-mono text-base text-primary">
                  Full-Stack Developer & DevOps Enthusiast
                </p>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Software Engineering student at ESPRIT, building modern
                applications and growing into Cloud and DevOps engineering.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button
                  render={<a href="/resume.pdf" download />}
                  size="lg"
                  className="h-12 gap-2 rounded-full px-8"
                >
                  <Download className="size-4" /> Download CV
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

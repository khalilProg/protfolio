import { Award, Terminal as TerminalIcon } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Counter } from "@/components/counter"
import { Card } from "@/components/ui/card"
import { stats } from "@/lib/data"

const paragraphs = [
  "I am a Software Engineering student at ESPRIT based in Tunis, Tunisia. My journey started with web development and gradually expanded into backend systems, Linux administration, automation, and cloud technologies.",
  "I enjoy understanding how systems work under the hood, optimizing workflows, and building software that is both functional and maintainable.",
  "I use Arch Linux as my primary operating system and enjoy customizing my development environment with tools such as Neovim, Hyprland, and modern Linux tooling.",
  "My long-term goal is to become a DevOps and Cloud Engineer while maintaining strong software engineering fundamentals.",
]

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow="about" title="Engineering with curiosity" />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Card className="h-full border-border/60 bg-card/50 p-7 md:p-9">
              <div className="space-y-4">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-pretty leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="relative h-full overflow-hidden border-primary/30 bg-gradient-to-b from-primary/10 to-card/40 p-7 md:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/20 blur-3xl"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Award className="size-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">
                      Proudest Achievement
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-pretty leading-relaxed text-foreground/90">
                  Successfully building and maintaining a highly customized Arch
                  Linux development environment that serves as my daily
                  workstation for development, learning, and experimentation.
                </p>
                <div className="mt-6 flex items-center gap-2 rounded-lg border border-border/60 bg-background/40 px-3 py-2 font-mono text-xs text-muted-foreground">
                  <TerminalIcon className="size-3.5 text-primary" />
                  <span className="text-foreground">neofetch</span>
                  <span className="text-muted-foreground">→ OS: Arch Linux</span>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <Card
                key={stat.label}
                className="border-border/60 bg-card/40 p-6 text-center"
              >
                <p className="font-heading text-3xl font-bold text-primary md:text-4xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

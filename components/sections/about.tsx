import Image from "next/image"
import { Terminal } from "lucide-react"
import { SectionContainer } from "@/components/page-layout"
import { SectionHeading } from "@/components/section-heading"
import { aboutParagraphs, profile } from "@/lib/data"

export function About() {
  return (
    <SectionContainer id="about" className="bg-card">
      <div className="grid items-start gap-8 md:grid-cols-[1fr_0.68fr] lg:gap-20">
        <div>
          <SectionHeading id="about" title="A systems mindset" />
          <div className="max-w-[63ch] space-y-4 text-pretty leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <aside aria-labelledby="achievement-heading" className="mt-8 rounded-panel bg-signal-soft p-5 sm:p-7">
            <p className="flex items-center gap-2 text-sm font-semibold text-signal">
              <Terminal className="size-4 shrink-0" aria-hidden="true" /> Arch Linux workstation
            </p>
            <h3 id="achievement-heading" className="mt-2 font-heading text-2xl font-semibold">My daily development environment</h3>
            <p className="mt-2 max-w-prose text-pretty leading-relaxed text-muted-foreground">
              I built and maintain a customized Arch Linux workstation for development, learning, and experimentation.
            </p>
          </aside>
        </div>
        <figure className="grid max-w-[32rem] gap-3 md:sticky md:top-24">
          <div className="relative aspect-[5/4] overflow-hidden rounded-panel bg-secondary md:aspect-square">
            <Image src={profile.image} alt={`Portrait of ${profile.name}`} fill sizes="(max-width: 767px) 90vw, 40vw" className="object-cover object-center" />
          </div>
          <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-border pt-3 text-sm">
            <span className="font-semibold">{profile.name}</span><span className="text-muted-foreground">{profile.location}</span>
          </figcaption>
        </figure>
      </div>
    </SectionContainer>
  )
}

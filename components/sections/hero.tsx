import { ArrowDown, Download, MapPin } from "lucide-react"
import { FocusMap } from "@/components/focus-map"
import { SocialLinks } from "@/components/social-links"
import { buttonClass } from "@/components/ui/button"
import { profile } from "@/lib/data"

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" tabIndex={-1} className="hero">
      <div className="page-width hero-layout">
        <div className="hero-copy min-w-0">
          <h1 id="home-heading" className="font-heading font-bold">{profile.name}</h1>
          <p className="hero-role font-heading">{profile.title}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#projects" className={buttonClass()}>
              View Projects <ArrowDown aria-hidden="true" />
            </a>
            <a href={profile.resume} download className={buttonClass("outline")}>
              <Download aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 text-signal" /> {profile.location}
            </p>
            <SocialLinks />
          </div>
        </div>
        <FocusMap />
      </div>
    </section>
  )
}

import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Github, Linkedin } from "@/components/icons"
import { SectionContainer } from "@/components/page-layout"
import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/lib/data"

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "GitHub", value: "github.com/khalilProg", href: profile.github, Icon: Github },
  { label: "LinkedIn", value: "khalil-boujemaa", href: profile.linkedin, Icon: Linkedin },
]

export function Contact() {
  return (
    <SectionContainer id="contact" className="bg-card">
      <SectionHeading
        id="contact"
        title="Let's build something"
        description="Open to internships and junior opportunities in Software Engineering, Full-Stack, DevOps, Cloud, and Platform Engineering."
      />

      <div className="grid items-start gap-6 md:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <ul aria-label="Contact information" className="divide-y divide-border border-y border-border">
          <li className="flex items-center gap-3 px-2 py-3.5">
            <MapPin aria-hidden="true" className="size-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm font-medium">{profile.location}</p>
            </div>
          </li>
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("https:") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 px-2 py-3.5 hover:bg-accent motion-safe:transition-colors"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-sm font-medium [overflow-wrap:anywhere]">{value}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="ms-auto size-4 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
        <ContactForm recipient={profile.email} />
      </div>
    </SectionContainer>
  )
}

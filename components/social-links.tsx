import { Mail } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"
import { buttonClass } from "@/components/ui/button"
import { profile } from "@/lib/data"

const links = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
]

export function SocialLinks({ includeEmail = false }: { includeEmail?: boolean }) {
  return (
    <ul aria-label="Social links" className="flex flex-wrap gap-2">
      {links.filter(({ label }) => includeEmail || label !== "Email").map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={href.startsWith("https:") ? "_blank" : undefined}
            rel="noreferrer"
            className={buttonClass("ghost", "w-11 border-border p-0")}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

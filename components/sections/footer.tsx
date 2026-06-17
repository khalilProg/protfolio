import { Mail, Terminal } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"
import { profile } from "@/lib/data"

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center md:flex-row md:justify-between md:text-left md:px-6">
        <div>
          <a
            href="#home"
            className="flex items-center justify-center gap-2 font-mono text-sm font-semibold md:justify-start"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Terminal className="size-3.5" />
            </span>
            ~/khalil
          </a>
          <p className="mt-3 text-sm text-muted-foreground">
            © 2026 {profile.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Github className="size-4.5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Linkedin className="size-4.5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Mail className="size-4.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

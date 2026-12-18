import Link from "next/link"
import { CircuitBoard } from "lucide-react"
import { SocialLinks } from "@/components/social-links"
import { profile } from "@/lib/data"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-6">
      <div className="page-width flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div>
          <Link href="/#home" className="inline-flex min-h-11 items-center gap-2 font-heading text-lg font-bold">
            <CircuitBoard aria-hidden="true" className="size-4 text-signal" />
            Khalil Boujemaa
          </Link>
          <p className="text-sm text-muted-foreground">© 2026 {profile.name}</p>
        </div>
        <SocialLinks includeEmail />
      </div>
    </footer>
  )
}

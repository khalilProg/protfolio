import Link from "next/link"
import { buttonClass } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="page-width section-space">
      <h1 className="font-heading text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">The page may have moved. You can browse the available projects on the homepage.</p>
      <Link href="/#projects" className={buttonClass("primary", "mt-6")}>Browse projects</Link>
    </div>
  )
}

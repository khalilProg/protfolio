import type { ReactNode } from "react"
import { Footer } from "@/components/sections/footer"
import { Navbar } from "@/components/navbar"
import { experiences, navLinks } from "@/lib/data"
import { cn } from "@/lib/utils"

export function PageLayout({ children }: { children: ReactNode }) {
  const links = experiences.length
    ? navLinks.flatMap((link) => link.href === "#education"
      ? [link, { label: "Experience", href: "#experience" }]
      : [link])
    : navLinks

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-background px-4 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar links={links} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  )
}

export function SectionContainer({
  id,
  children,
  className,
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      tabIndex={-1}
      className={cn("section-space border-t border-border", className)}
    >
      <div className="page-width">{children}</div>
    </section>
  )
}

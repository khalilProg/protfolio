"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CircuitBoard, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

type NavLink = { label: string; href: string }

export function Navbar({ links }: { links: NavLink[] }) {
  const isHome = usePathname() === "/"
  const NavigationLink = isHome ? "a" : Link
  const [active, setActive] = useState("#home")
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!isHome) return
    const sections = links.flatMap(({ href }) => document.getElementById(href.slice(1)) ?? [])
    let frame = 0

    function update() {
      frame = 0
      const line = window.innerHeight * 0.35
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= line)
      setActive(current ? `#${current.id}` : "#home")
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [isHome, links])

  useEffect(() => {
    if (!open) return

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        toggle.current?.focus()
      }
    }

    const desktop = window.matchMedia("(min-width: 64rem)")
    function resetAtDesktop(event: MediaQueryListEvent) {
      if (event.matches) {
        if (menu.current?.contains(document.activeElement)) header.current?.querySelector("a")?.focus()
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", dismiss)
    document.addEventListener("keydown", escape)
    desktop.addEventListener("change", resetAtDesktop)
    return () => {
      document.removeEventListener("pointerdown", dismiss)
      document.removeEventListener("keydown", escape)
      desktop.removeEventListener("change", resetAtDesktop)
    }
  }, [open])

  function navigationLinks(mobile: boolean) {
    return links.map(({ label, href }) => (
      <li key={href}>
        <NavigationLink
          href={isHome ? href : `/${href}`}
          aria-current={isHome && active === href ? "location" : undefined}
          onClick={mobile ? () => setOpen(false) : undefined}
          className={cn(
            "flex min-h-11 items-center rounded-(--control-radius) px-3 text-sm font-medium text-muted-foreground hover:bg-accent/60 hover:text-foreground motion-safe:transition-colors motion-safe:duration-(--motion-fast) motion-safe:ease-(--ease-out)",
            "aria-[current=location]:bg-accent/80 aria-[current=location]:text-primary aria-[current=location]:hover:bg-accent",
          )}
        >
          {label}
        </NavigationLink>
      </li>
    ))
  }

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-border bg-background">
      <nav aria-label="Main navigation" className="page-width relative flex min-h-(--nav-height) items-center justify-between gap-4">
        <NavigationLink
          href={isHome ? "#home" : "/#home"}
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 font-heading text-lg font-bold"
        >
          <CircuitBoard aria-hidden="true" className="size-5 text-signal" />
          Khalil Boujemaa
        </NavigationLink>

        <ul className="hidden items-center gap-1 lg:flex">{navigationLinks(false)}</ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            ref={toggle}
            variant="ghost"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            className="w-11 border-border p-0 lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        <ul
          ref={menu}
          id="mobile-navigation"
          hidden={!open}
          className="absolute inset-x-(--page-gutter) top-full mt-2 max-h-[calc(100dvh-var(--nav-height)-1rem)] overflow-auto rounded-panel border border-border bg-card p-2 shadow-lg space-y-1 lg:hidden"
        >
          {navigationLinks(true)}
        </ul>
      </nav>
    </header>
  )
}

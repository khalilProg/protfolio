"use client"

import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { Check, Send } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { contactItems, profile } from "@/lib/data"

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "")
    const message = String(data.get("message") ?? "")
    const body = encodeURIComponent(`${message}\n\n— ${name}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio contact from ${name}`,
    )}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="contact"
          title="Let's build something"
          description="Open to internships and junior opportunities in Software Engineering, Full-Stack, DevOps, Cloud, and Platform Engineering."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Card className="flex h-full flex-col gap-3 border-border/60 bg-card/50 p-6 md:p-7">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-4 rounded-xl border border-border/50 bg-background/40 p-4 transition-colors hover:border-primary/40 hover:bg-accent/40">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                )
              })}
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="border-border/60 bg-card/50 p-6 md:p-7">
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="bg-background/50"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="bg-background/50"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    className="resize-none bg-background/50"
                  />
                </div>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2 rounded-full"
                  >
                    {sent ? (
                      <>
                        <Check className="size-4" /> Opening your mail client
                      </>
                    ) : (
                      <>
                        <Send className="size-4" /> Send Message
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

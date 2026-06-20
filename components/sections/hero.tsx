"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { ArrowRight, Download } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"
import { profile } from "@/lib/data"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 md:pt-32"
    >
      {/* animated background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-20 top-20 size-72 rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 top-1/3 size-80 rounded-full bg-chart-2/15 blur-3xl"
        />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center md:px-6">

        {profile.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            className="mb-8 overflow-hidden rounded-full border-4 border-primary/20 shadow-xl"
          >
            <Image
              src={profile.image}
              alt={profile.name}
              width={160}
              height={160}
              priority
              quality={100}
              className="size-32 object-cover object-[center_15%] scale-125 sm:size-40"
            />
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl"
        >
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 font-mono text-base font-medium text-primary sm:text-lg"
        >
          {profile.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            render={<a href="#projects" />}
            size="lg"
            className="h-12 gap-2 rounded-full px-8 text-base"
          >
            View Projects <ArrowRight className="size-4" />
          </Button>
          <Button
            render={<a href="/resume.pdf" download />}
            size="lg"
            variant="outline"
            className="h-12 gap-2 rounded-full px-8 text-base"
          >
            <Download className="size-4" /> Download Resume
          </Button>
          <div className="flex items-center gap-3">
            <Button
              render={
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                />
              }
              size="icon"
              variant="ghost"
              className="size-12 rounded-full border border-border/60"
            >
              <Github className="size-5.5" />
            </Button>
            <Button
              render={
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                />
              }
              size="icon"
              variant="ghost"
              className="size-12 rounded-full border border-border/60"
            >
              <Linkedin className="size-5.5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

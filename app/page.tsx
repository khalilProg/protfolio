import { ScrollProgress } from "@/components/scroll-progress"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Education } from "@/components/sections/education"
import { Resume } from "@/components/sections/resume"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative overflow-x-hidden">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

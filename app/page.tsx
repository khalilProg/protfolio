import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Education, ExperienceTimeline } from "@/components/sections/experience-timeline"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Resume } from "@/components/sections/resume"
import { Skills } from "@/components/sections/skills"
import { profile } from "@/lib/data"

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      description: profile.title,
      url: profile.url,
      image: new URL(profile.image, profile.url).href,
      sameAs: [profile.github, profile.linkedin],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Education />
      <ExperienceTimeline />
      <Resume />
      <Contact />
    </>
  )
}

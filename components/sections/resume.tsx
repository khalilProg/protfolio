import { ArrowUpRight, Download, FileText } from "lucide-react"
import { SectionContainer } from "@/components/page-layout"
import { buttonClass } from "@/components/ui/button"
import { profile } from "@/lib/data"

export function Resume() {
  return (
    <SectionContainer id="resume">
      <div className="resume-band">
        <div>
          <FileText aria-hidden="true" className="mb-4 size-7 text-signal" />
          <h2 id="resume-heading" className="section-title">My resume</h2>
          <p className="mt-3 max-w-[52ch] text-pretty leading-relaxed text-muted-foreground">
            Software Engineering student at ESPRIT, building modern applications and growing into Cloud and DevOps engineering.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={profile.resume} download className={buttonClass()}><Download aria-hidden="true" /> Download CV</a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className={buttonClass("outline")}><ArrowUpRight aria-hidden="true" /> View PDF <span className="sr-only">(opens in a new tab)</span></a>
        </div>
      </div>
    </SectionContainer>
  )
}

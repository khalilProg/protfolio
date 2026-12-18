import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  title,
  description,
  split = false,
}: {
  id: string
  title: string
  description?: string
  split?: boolean
}) {
  return (
    <header className={cn("mb-8 sm:mb-11", split && "md:flex md:items-end md:justify-between md:gap-12")}>
      <h2 id={`${id}-heading`} className="section-title">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 max-w-[40ch] text-pretty leading-relaxed text-muted-foreground", split && "md:mt-0")}>{description}</p>
      )}
    </header>
  )
}

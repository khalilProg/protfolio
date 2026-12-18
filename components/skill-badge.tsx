export function SkillBadge({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs leading-5 text-foreground">
      {children}
    </span>
  )
}

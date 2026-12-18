import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

type Variant = "primary" | "outline" | "ghost"

const variants: Record<Variant, string> = {
  primary: "border-transparent bg-primary text-primary-foreground hover:bg-primary/85",
  outline: "border-input text-foreground hover:border-primary hover:bg-accent",
  ghost: "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
}

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-(--control-radius) border px-4 text-sm font-semibold motion-safe:transition-colors motion-safe:duration-(--motion-fast) [&>svg]:size-4 [&>svg]:shrink-0",
    variants[variant],
    className,
  )
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, cn("cursor-pointer", className))} {...props} />
}

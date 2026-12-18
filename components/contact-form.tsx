"use client"

import { useState, type FormEvent } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const fieldClass = "min-h-11 w-full rounded-(--control-radius) border border-input bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground"

export function ContactForm({ recipient }: { recipient: string }) {
  const [draftOpened, setDraftOpened] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\r\n\r\n— ${name}\r\n${email}`)

    setDraftOpened(true)
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`
  }

  return (
    <form
      action={`mailto:${recipient}`}
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      onInput={() => draftOpened && setDraftOpened(false)}
      className="grid gap-4 rounded-panel border border-border bg-card p-5 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClass} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Message
        <textarea name="message" required rows={5} className={`${fieldClass} resize-y`} />
      </label>
      <div>
        <Button type="submit" className="w-full sm:w-fit"><Send aria-hidden="true" /> Open email draft</Button>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground" role="status">
          {draftOpened ? "If your email app didn’t open, use the email address listed here." : "All fields are required. This opens a draft in your email app."}
        </p>
      </div>
    </form>
  )
}

"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { PHONE_SMS } from "@/lib/site"
import { sendQuestion } from "@/app/actions/ask"

type AskButtonProps = {
  className?: string
  size?: "default" | "lg"
}

// Device-aware "ask" action. Both variants render; CSS (.ask-touch / .ask-desktop
// in globals.css) shows one based on the primary pointer. No user-agent sniffing,
// no window branching. Booking stays the primary filled button; this is outline.
export function AskButton({ className, size = "lg" }: AskButtonProps) {
  return (
    <>
      {/* Touch devices keep the sms: link, behavior unchanged. */}
      <Button asChild size={size} variant="outline" className={cn("ask-touch", className)}>
        <a href={PHONE_SMS}>Text me a question</a>
      </Button>

      {/* Pointer devices open a question form. */}
      <AskDialog className={className} size={size} />
    </>
  )
}

const REPLY_OPTIONS = [
  { value: "text", label: "Text" },
  { value: "call", label: "Call" },
  { value: "email", label: "Email" },
]

function AskDialog({ className, size }: AskButtonProps) {
  const uid = useId()
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setStatus("idle")
          setErrorMessage("")
        }
      }}
    >
      <DialogTrigger asChild>
        <Button size={size} variant="outline" className={cn("ask-desktop", className)}>
          Ask me a question
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-light">Ask me a question</DialogTitle>
          <DialogDescription className="text-base">
            Ask anything before you book. I reply between lessons, usually the same day.
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <p className="py-6 text-base text-primary">
            Thank you. I&apos;ll be in touch soon, usually the same day.
          </p>
        ) : (
          <form
            className="space-y-4"
            action={async (formData) => {
              setStatus("submitting")
              setErrorMessage("")
              const result = await sendQuestion(formData)
              if ("error" in result) {
                setStatus("error")
                setErrorMessage(result.error)
              } else {
                setStatus("success")
              }
            }}
          >
            {/* Honeypot, kept offscreen so real visitors never see it. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor={`${uid}-company`}>Company</label>
              <input
                id={`${uid}-company`}
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${uid}-name`} className="text-base">
                Your name
              </Label>
              <Input id={`${uid}-name`} name="name" required className="h-11 text-base" />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${uid}-contact`} className="text-base">
                Phone or email
              </Label>
              <Input id={`${uid}-contact`} name="contact" required className="h-11 text-base" />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-base">How should I reply?</legend>
              <RadioGroup name="reply" defaultValue="text" className="flex gap-6 pt-1">
                {REPLY_OPTIONS.map((option) => (
                  <div key={option.value} className="flex items-center gap-2">
                    <RadioGroupItem
                      id={`${uid}-reply-${option.value}`}
                      value={option.value}
                      className="size-5"
                    />
                    <Label htmlFor={`${uid}-reply-${option.value}`} className="text-base font-normal">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor={`${uid}-question`} className="text-base">
                Your question
              </Label>
              <Textarea
                id={`${uid}-question`}
                name="question"
                required
                rows={4}
                className="text-base"
              />
            </div>

            {status === "error" && <p className="text-base text-red-600">{errorMessage}</p>}

            <Button
              type="submit"
              size="lg"
              disabled={status === "submitting"}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {status === "submitting" ? "Sending..." : "Send"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

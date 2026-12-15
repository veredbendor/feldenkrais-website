"use server"

import { Resend } from "resend"
import { EMAIL, PHONE_DISPLAY } from "@/lib/site"

export type AskResult = { success: true } | { error: string }

const GENERIC_ERROR = `Something went wrong. Please call or text ${PHONE_DISPLAY}.`

const REPLY_LABELS: Record<string, string> = {
  text: "Text",
  call: "Call",
  email: "Email",
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function sendQuestion(formData: FormData): Promise<AskResult> {
  // Honeypot. Real visitors never fill this. Pretend success so bots move on.
  const honeypot = (formData.get("company") as string | null)?.trim()
  if (honeypot) {
    return { success: true }
  }

  const name = ((formData.get("name") as string | null) ?? "").trim()
  const contact = ((formData.get("contact") as string | null) ?? "").trim()
  const replyPref = ((formData.get("reply") as string | null) ?? "text").trim()
  const question = ((formData.get("question") as string | null) ?? "").trim()

  if (name.length < 1 || name.length > 100) {
    return { error: "Please enter your name." }
  }
  if (contact.length < 5 || contact.length > 150) {
    return { error: "Please enter a phone number or email so I can reply." }
  }
  if (question.length < 5 || question.length > 2000) {
    return { error: "Please enter your question." }
  }

  const isEmail = EMAIL_PATTERN.test(contact)
  const replyLabel = REPLY_LABELS[replyPref] ?? "Text"

  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM ?? "Sonoma Feldenkrais <hello@sonomafeldenkrais.com>",
      to: EMAIL,
      replyTo: isEmail ? contact : undefined,
      subject: `Website question from ${name}`,
      text: [
        `Name: ${name}`,
        `Phone or email: ${contact}`,
        `How to reply: ${replyLabel}`,
        "",
        "Question:",
        question,
      ].join("\n"),
    })

    if (error) {
      return { error: GENERIC_ERROR }
    }
    return { success: true }
  } catch {
    return { error: GENERIC_ERROR }
  }
}

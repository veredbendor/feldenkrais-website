"use client"

import { useEffect, useRef } from "react"
import Cal, { getCalApi } from "@calcom/embed-react"
import { CAL_LINK } from "@/lib/site"

const NAMESPACE = "feldenkrais-session"

// Site palette tokens (app/globals.css) converted from oklch to hex. Cal colors
// the booker from these cal-* CSS variables; brandColor on the config is the
// older alias. No new colors: every value below is an existing design token.
const BRAND = "#5C5542" // --primary (oklch 0.45 0.03 90)
const BRAND_EMPHASIS = "#49432F" // darker primary for the confirm hover
const PAGE_BG = "#F3EDE7" // --background (warm cream)
const SURFACE = "#FBF8F5" // --card
const SURFACE_EMPHASIS = "#DED6CD" // --secondary (soft beige)
const TEXT = "#25211D" // --foreground (deep brown)
const TEXT_MUTED = "#6A615B" // --muted-foreground
const BORDER = "#D4CCC3" // --border

// Inline Cal.com embed for the 60-minute private session. Opens straight on the
// date and time picker for this one event type. Light theme, brand olive to
// match the site. getCalApi styling runs once after the embed script loads.
export function BookingEmbed() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ;(async () => {
      const cal = await getCalApi({ namespace: NAMESPACE })
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: {
            "cal-brand": BRAND,
            "cal-brand-emphasis": BRAND_EMPHASIS,
            "cal-brand-text": "#FFFFFF",
            "cal-bg": PAGE_BG,
            "cal-bg-emphasis": SURFACE_EMPHASIS,
            "cal-bg-subtle": SURFACE,
            "cal-bg-muted": SURFACE,
            "cal-text": TEXT,
            "cal-text-emphasis": TEXT,
            "cal-text-subtle": TEXT_MUTED,
            "cal-text-muted": TEXT_MUTED,
            "cal-border": BORDER,
            "cal-border-subtle": BORDER,
            "cal-border-emphasis": TEXT_MUTED,
          },
          dark: {},
        },
      })
      // On a successful booking the confirmation renders inside the iframe,
      // which can sit below the intro and bio. Bring it into view.
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
        },
      })
    })()
  }, [])

  return (
    <div ref={containerRef} className="scroll-mt-24">
      <Cal
        namespace={NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", theme: "light", brandColor: BRAND }}
      />
    </div>
  )
}

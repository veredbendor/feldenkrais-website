"use client"

import { useEffect, useRef } from "react"
import Cal, { getCalApi } from "@calcom/embed-react"
import { CAL_LINK } from "@/lib/site"

const NAMESPACE = "feldenkrais-session"

// Site --primary (oklch(0.45 0.03 90)) as hex. Cal colors the booker from the
// cal-brand CSS variable; brandColor on the config is the older alias.
const BRAND = "#5C5542"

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
            "cal-brand-emphasis": "#49432F",
            "cal-brand-text": "#FFFFFF",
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

"use client"

import { useEffect } from "react"
import Cal, { getCalApi } from "@calcom/embed-react"
import { CAL_LINK } from "@/lib/site"

const NAMESPACE = "feldenkrais-session"

// Inline Cal.com embed for the 60-minute private session. Opens straight on the
// date and time picker for this one event type. Light theme, brand olive to
// match the site. getCalApi styling runs once after the embed script loads.
export function BookingEmbed() {
  useEffect(() => {
    ;(async () => {
      const cal = await getCalApi({ namespace: NAMESPACE })
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#5C5542",
            "cal-brand-emphasis": "#49432F",
            "cal-brand-text": "#FFFFFF",
          },
          dark: {},
        },
      })
    })()
  }, [])

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={CAL_LINK}
      style={{ width: "100%", height: "100%", overflow: "scroll" }}
      config={{ layout: "month_view", theme: "light" }}
    />
  )
}

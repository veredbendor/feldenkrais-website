import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CAL_URL, PHONE_TEL, PHONE_DISPLAY } from "@/lib/site"
import { BookingEmbed } from "@/components/booking-embed"
import { AskButton } from "@/components/ask-button"

export default function BookPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader hideCta />

      {/* Hero Section */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-light tracking-tight text-balance">Book a Private Session</h1>
            <p className="text-base md:text-lg font-light text-muted-foreground">
              For pain that has not resolved, for balance you can trust, and for moving well at any age
            </p>
            <p className="text-base font-medium">60 minutes, $120. Rohnert Park home studio.</p>
            <div className="flex justify-center">
              <AskButton size="default" className="border-primary/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Booking embed */}
      <section className="py-8 md:py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="rounded-lg border border-primary/10 bg-card overflow-hidden shadow-[var(--shadow-soft)]">
              <BookingEmbed />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Prefer a new tab?{" "}
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Open the booking page
              </a>
              . Trouble booking? Call{" "}
              <a href={`tel:${PHONE_TEL}`} className="text-primary hover:underline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

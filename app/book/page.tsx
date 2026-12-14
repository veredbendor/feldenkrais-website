import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/site"
import { BookingEmbed } from "@/components/booking-embed"
import { AskButton } from "@/components/ask-button"

export default function BookPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader hideCta />

      {/* Header + booking embed. Compact so the scheduler sits above the fold. */}
      <section className="pt-6 md:pt-8 pb-12 md:pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <Image
              src="/images/sonoma-feldenkrais-session-rohnert-park.webp"
              alt="Vered guiding a client's knee and foot during a Feldenkrais session"
              width={1722}
              height={1148}
              className="w-40 sm:w-[180px] h-auto rounded-xl shrink-0"
              priority
            />
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-light tracking-tight text-balance">Book a Private Session</h1>
              <p className="text-base font-medium">60 minutes, $120. Rohnert Park home studio.</p>
            </div>
            <div className="sm:ml-auto">
              <AskButton size="default" className="border-primary/30" />
            </div>
          </div>

          <div className="max-w-5xl mx-auto mt-6 md:mt-8 space-y-6">
            <BookingEmbed />
            <p className="text-center text-sm text-muted-foreground">
              Trouble booking? Call or text{" "}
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

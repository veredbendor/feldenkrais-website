import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Logo } from "@/components/logo"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatFeldenkraisSection } from "@/components/sections/what-feldenkrais"
import { PricingSection } from "@/components/sections/pricing"
import { BioSection } from "@/components/sections/bio"
import { FaqSection } from "@/components/sections/faq"
import {
  BOOKING_URL,
  SITE_URL,
  SITE_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
} from "@/lib/site"

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "One-to-one Feldenkrais Functional Integration lessons with Vered Ben-Dor, Guild Certified Feldenkrais Practitioner, in Rohnert Park, Sonoma County. Gentle, hands-on movement education for persistent pain, balance and ease of movement.",
  founder: "Vered Ben-Dor",
  email: EMAIL,
  telephone: PHONE_TEL,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rohnert Park",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    "Rohnert Park",
    "Cotati",
    "Petaluma",
    "Santa Rosa",
    "Sebastopol",
    "Sonoma",
    "Novato",
    "Penngrove",
  ],
  potentialAction: {
    "@type": "ReserveAction",
    target: BOOKING_URL,
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <SiteHeader />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Logo className="h-12 w-12 text-primary mx-auto" />
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
              Feldenkrais<sup>&reg;</sup> &middot; Rohnert Park, Sonoma County
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.02em] leading-[1.05] text-balance">
              Move with more ease, and less pain
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Gentle one-to-one lessons in a quiet home studio in Rohnert Park. For pain that
              has not resolved, for balance you can trust, and for moving well at any age.
              Fully clothed, hands-on, never forced.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button
                asChild
                size="lg"
                className="group w-full sm:w-auto rounded-full h-11 px-7 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]"
              >
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Book a session
                  <span className="flex size-6 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3.5"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto rounded-full h-11 px-7 border-primary/25 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]"
              >
                <a href={`tel:${PHONE_TEL}`}>Free 15-minute call</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Not sure if this is right for you? Call {PHONE_DISPLAY} and ask.
            </p>
          </div>
        </div>
      </section>

      {/* What it is */}
      <WhatFeldenkraisSection />

      {/* Group class strip */}
      <section id="workshop" className="py-6">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between rounded-lg border border-primary/10 bg-card/60 shadow-[var(--shadow-soft)] px-5 py-4">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                  Group class in Sebastopol
                </p>
                <h2 className="text-lg font-light">Release Your Neck &amp; Shoulders</h2>
                <p className="text-sm text-muted-foreground">
                  4 Thursdays from October 29 &middot; 9&ndash;10 AM &middot; $20 drop-in
                  &middot; Sebastopol
                </p>
                <p className="text-xs text-muted-foreground/80">
                  Same method, done as a class. You follow spoken instructions on a mat instead
                  of being guided by hand.
                </p>
              </div>
              <Button variant="outline" className="rounded-full border-primary/25 whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]" asChild>
                <Link href="/workshop">Learn more</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The Feldenkrais Method */}
      <section id="method" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-2xl md:text-3xl font-light text-center">
              The Feldenkrais Method<sup className="text-sm">&reg;</sup>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                The Feldenkrais Method<sup className="text-[10px]">&reg;</sup> of somatic education
                uses gentle movement and directed attention to help you find easier, more effective
                ways of doing what matters to you. You can expand your range of motion, improve
                flexibility and coordination, and rediscover your natural capacity for graceful,
                efficient movement. Because how you move is how you move through life, these changes
                often carry over into your thinking, emotional balance, and problem solving.
              </p>
              <p>
                The Method draws on physics, biomechanics, and a practical understanding of how
                humans learn and develop. As Moshe Feldenkrais put it, &ldquo;We move according to
                our perceived self-image.&rdquo; As your awareness grows, habits and unnecessary
                tension become visible, and new options appear. That sensitivity is what lets you
                live more fully, efficiently, and comfortably.
              </p>
              <p className="text-foreground">There are two ways to experience the work.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="border-primary/10 bg-card shadow-[var(--shadow-soft)]">
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Awareness Through Movement<sup className="text-[10px]">&reg;</sup>
                    </span>{" "}
                    lessons are taught in a group, with students following the teacher&rsquo;s
                    verbal guidance.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-primary/10 bg-card shadow-[var(--shadow-soft)]">
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Functional Integration<sup className="text-[10px]">&reg;</sup>
                    </span>{" "}
                    sessions are one-on-one lessons in which the fully clothed student is guided
                    through touch, movement, and words.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section id="testimonials" className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-light text-center mb-8">
              What clients say
            </h2>
            <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)] h-full">
              <CardContent className="p-6 md:p-8 h-full">
                <div className="flex h-full flex-col space-y-4">
                  <div className="grid sm:grid-cols-[140px_1fr] gap-6 md:gap-8 items-start">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden mx-auto sm:mx-0 w-full max-w-[140px]">
                      <Image
                        src="/images/amy-sparrow.png"
                        alt="Dr. Amy Sparrow, Acupuncturist"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col space-y-4">
                      <div
                        className="flex gap-0.5 text-primary text-lg"
                        role="img"
                        aria-label="Rated 5 out of 5 stars"
                      >
                        <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      </div>
                      <blockquote className="text-lg md:text-xl font-light leading-relaxed text-balance">
                        &ldquo;After one session, my left leg felt more fully planted on the ground,
                        and my knees had a new ease and range of motion in tai chi.&rdquo;
                      </blockquote>
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Vered&rsquo;s technique is just right: gentle, slow movements and a firm, sure
                    touch. At the start of the session she went directly to my left knee, my one
                    hanging-on impact injury from 30 years ago! She astutely combined skilled
                    observation with sensing. Afterward my whole body felt looser and my nervous
                    system felt deeply relaxed. I could really feel the change, and it felt good.
                    I look forward to more sessions, to going deeper and letting the change last
                    longer.
                  </p>
                  <div className="flex-1" aria-hidden="true" />
                  <footer className="pt-4 border-t border-border">
                    <p className="text-sm font-medium">Dr. Amy Sparrow</p>
                    <p className="text-xs text-muted-foreground">
                      LAc, DAOM, Revive Acupuncture and Herbal Medicine
                    </p>
                  </footer>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)] h-full">
              <CardContent className="p-6 md:p-8 h-full">
                <div className="flex h-full flex-col space-y-4">
                  <div className="grid sm:grid-cols-[140px_1fr] gap-6 md:gap-8 items-start">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden mx-auto sm:mx-0 w-full max-w-[140px]">
                      <Image
                        src="/images/robin-birdfeather.png"
                        alt="Robin Birdfeather, Trigger Point Myotherapist"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col space-y-4">
                      <div
                        className="flex gap-0.5 text-primary text-lg"
                        role="img"
                        aria-label="Rated 5 out of 5 stars"
                      >
                        <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      </div>
                      <blockquote className="text-lg md:text-xl font-light leading-relaxed text-balance">
                        &ldquo;Working with Vered is a joy. The beautiful, soulfully slow pace brings
                        me to a peaceful place. On a scale of 10, I feel an 11.&rdquo;
                      </blockquote>
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    As a trigger point myotherapist, I feel the profoundly calming, integrating,
                    soft energy of the Feldenkrais process as a completion of the other body/mind
                    treatments in my own healing. Working with Vered is a joy, and I am able to
                    trust completely how the beautiful, soulfully slow pace brings me to a
                    peaceful place. Those deeper, often hidden and stuck, encapsulated body
                    experiences are given allowance and new freedom to let go, in a soft, flowing
                    way that lasts.
                  </p>
                  <div className="flex-1" aria-hidden="true" />
                  <footer className="pt-4 border-t border-border">
                    <p className="text-sm font-medium">Robin Birdfeather</p>
                    <p className="text-xs text-muted-foreground">
                      BA, MTPT (Trigger Point Myotherapist)
                    </p>
                  </footer>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)] h-full">
              <CardContent className="p-6 md:p-8 h-full">
                <div className="flex h-full flex-col space-y-4">
                  <div className="grid sm:grid-cols-[140px_1fr] gap-6 md:gap-8 items-start">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden mx-auto sm:mx-0 w-full max-w-[140px]">
                      <Image
                        src="/images/nelle-churchill.jpg"
                        alt="Nelle Churchill, Fascial Stretch Specialist"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col space-y-4">
                      <div
                        className="flex gap-0.5 text-primary text-lg"
                        role="img"
                        aria-label="Rated 5 out of 5 stars"
                      >
                        <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      </div>
                      <blockquote className="text-lg md:text-xl font-light leading-relaxed text-balance">
                        &ldquo;The session was so lovely. I felt very safe and very comfortable as
                        Vered moved my body in ways that felt attuned and intentional.&rdquo;
                      </blockquote>
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    The movement felt very educational for my body and really boosted my
                    proprioception and body awareness. I have noticed that I am more grounded on
                    my feet. I have had ankle issues that began from a very bad sprain when I was
                    13, and I am 30 now. I am walking differently and just feeling force move
                    through my body differently. It is really amazing, and the change has been
                    lasting.
                  </p>
                  <div className="flex-1" aria-hidden="true" />
                  <footer className="pt-4 border-t border-border">
                    <p className="text-sm font-medium">Nelle Churchill</p>
                    <p className="text-xs text-muted-foreground">
                      Fascial Stretch Specialist, Re&middot;Fascia
                    </p>
                  </footer>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)] h-full">
              <CardContent className="p-6 md:p-8 h-full">
                <div className="flex h-full flex-col space-y-4">
                  <div className="grid sm:grid-cols-[140px_1fr] gap-6 md:gap-8 items-start">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden mx-auto sm:mx-0 w-full max-w-[140px]">
                      <Image
                        src="/images/leiah-bowden.jpg"
                        alt="Leiah Bowden, Lightspeak Transformational Arts"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col space-y-4">
                      <div
                        className="flex gap-0.5 text-primary text-lg"
                        role="img"
                        aria-label="Rated 5 out of 5 stars"
                      >
                        <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                      </div>
                      <blockquote className="text-lg md:text-xl font-light leading-relaxed text-balance">
                        &ldquo;When I walked in, I had to hold onto the wall to climb the two
                        steps. When I left, I walked down those steps easily and
                        confidently.&rdquo;
                      </blockquote>
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    I arrived feeling unbalanced, and I left with my knees feeling so much
                    stronger. The session itself was such a treat, and so relaxing.
                    Vered&rsquo;s movements were calming and made me feel completely and gently
                    supported. Every movement felt welcome, with just the right amount of
                    pressure. When she bent my legs and my feet, not once did she go farther than
                    was comfortable. I could feel my knees, ankles, wrists, shoulders and elbows
                    all let go of tension. I feel so much stronger, easier in my body and more
                    fluid than I did when I walked in!
                  </p>
                  <div className="flex-1" aria-hidden="true" />
                  <footer className="pt-4 border-t border-border">
                    <p className="text-sm font-medium">Leiah Bowden</p>
                    <p className="text-xs text-muted-foreground">
                      Lightspeak Transformational Arts
                    </p>
                  </footer>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)] h-full">
              <CardContent className="p-6 md:p-8 h-full">
                <div className="flex h-full flex-col space-y-4">
                  <div
                    className="flex gap-0.5 text-primary text-lg"
                    role="img"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  </div>
                  <blockquote className="text-lg md:text-xl font-light leading-relaxed text-balance">
                    &ldquo;Vered opened a door to something completely new for me. It was like a
                    dialogue happening.&rdquo;
                  </blockquote>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    She approached my body with regard for its intelligence and its integrity, and
                    the subtleness and quietness of the work allowed for very careful listening and
                    exploration. It was like a dialogue happening. I really experienced a sense of
                    the consciousness of my body in a way I have never experienced before, a whole
                    new way of approaching my body that felt really wonderful.
                  </p>
                  <div className="flex-1" aria-hidden="true" />
                  <footer className="pt-4 border-t border-border">
                    <p className="text-sm font-medium">Lauren Schneider</p>
                    <p className="text-xs text-muted-foreground">
                      Licensed Marriage and Family Therapist (LMFT)
                    </p>
                  </footer>
                </div>
              </CardContent>
            </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What changes */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/feldenkrais-session-bg.png"
            alt=""
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-light text-center mb-8">
              What people notice
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Turning further to look behind you, without the effort",
                "Standing and sitting without bracing",
                "Fuller, quieter breathing",
                "Steadier walking on stairs and uneven ground",
                "Less pain, and less of the guarding that feeds it",
                "More range in dance, sport and martial arts",
              ].map((benefit) => (
                <Card key={benefit} className="border-primary/10 bg-card/80 backdrop-blur-sm shadow-[var(--shadow-soft)]">
                  <CardContent className="p-6 text-center">
                    <p className="text-base leading-relaxed">{benefit}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FaqSection />

      {/* Bio */}
      <BioSection />

      {/* Booking */}
      <section id="book" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-light">Book a session</h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-lg mx-auto">
              Pick a time that works for you, or call first if you would rather talk it through.
              Rohnert Park, close to Cotati, Penngrove, Petaluma and south Santa Rosa.
            </p>
            <Card className="border border-primary/10 bg-card shadow-[var(--shadow-soft)]">
              <CardContent className="p-6 space-y-5">
                <Button
                  asChild
                  size="lg"
                  className="group w-full rounded-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]"
                >
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    See available times
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3.5"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </Button>
                <div className="flex flex-col items-center gap-3">
                  <div className="relative w-28 h-28 rounded overflow-hidden border border-primary/10 bg-white p-1">
                    <Image
                      src="/images/booking-qr-code.jpg"
                      alt="Scan to book a Feldenkrais lesson"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Or scan to book from your phone</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-sm pt-4 border-t border-border">
                  <a href={`tel:${PHONE_TEL}`} className="text-primary hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                  <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">
                    {EMAIL}
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

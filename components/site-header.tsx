import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { BOOKING_PATH } from "@/lib/site"

export function SiteHeader({
  cta = { label: "Book a session", href: BOOKING_PATH },
  hideCta = false,
}: {
  cta?: { label: string; href: string }
  hideCta?: boolean
}) {
  const isExternal = cta.href.startsWith("http")
  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 lg:py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-10 w-10 lg:h-12 lg:w-12 text-primary" />
          <span className="text-lg sm:text-xl lg:text-2xl font-semibold whitespace-nowrap">
            SONOMA FELDENKRAIS<sup className="text-xs">&reg;</sup>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm lg:text-base">
          <Link
            href="/what-is-feldenkrais"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            What is Feldenkrais
          </Link>
          <Link
            href="/try"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Try it
          </Link>
          <Link
            href="/pricing"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            href="/#testimonials"
            className="hidden lg:inline text-foreground/70 hover:text-foreground transition-colors"
          >
            Testimonials
          </Link>
          <Link
            href="/faq"
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Questions
          </Link>
        </nav>
        {!hideCta && (
          <Button
            asChild
            className="rounded-full lg:h-11 lg:px-6 lg:text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.99]"
          >
            {isExternal ? (
              <a href={cta.href} target="_blank" rel="noopener noreferrer">
                {cta.label}
              </a>
            ) : (
              <a href={cta.href}>{cta.label}</a>
            )}
          </Button>
        )}
      </div>
    </header>
  )
}

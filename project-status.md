# Project status

## Branch: text-me-cta (not merged)

Replaced the "Free 15-minute call" option with a text-first "Text me a question" link.

### What changed

- `lib/site.ts`: added `PHONE_SMS` (`sms:+17075839472`). `PHONE_DISPLAY` and
  `PHONE_TEL` already existed and stay the single source for the number.
- Secondary CTA in the hero (`app/page.tsx`), reusable CTA
  (`components/primary-cta.tsx`), pricing card (`components/sections/pricing.tsx`),
  and the `/book` session card (`app/book/page.tsx`):
  - Link text is now "Text me a question", href `PHONE_SMS`, kept as the
    outline/secondary style. The primary CTA stays "Book" to the Cal.com page.
  - Supporting line under each: "(707) 583-9472. Ask anything before you book.
    I reply between lessons, usually the same day." The number shows as visible
    plain text because `sms:` links do nothing on many desktops.
- `components/sections/faq.tsx`: added a closing FAQ item, "Still have a
  question?" / "Text me at (707) 583-9472." It flows into the FAQ JSON-LD
  automatically.
- JSON-LD: `telephone` stays in the LocalBusiness schema. No free-call or
  consultation wording existed in the meta description or either schema, so
  there was nothing to remove there.

### Verification

- `npx tsc --noEmit`: pass
- `pnpm build`: pass
- grep for "15-minute", "free call", "consult": no matches in app/components/lib
- No em dashes in changed files
- No new sections or features (no contact form, no chat widget)

## Manual to-do for Vered

- [ ] In Cal.com, hide or delete the free 15-minute event type so it is no
      longer bookable.
- [ ] In the Google Voice app, turn on text (SMS) notifications so the
      "Text me a question" messages reach you.

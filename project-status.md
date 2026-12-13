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

## Device-aware AskButton (same branch)

Made the "Text me a question" action device-aware and added a desktop question
form that emails through the existing Resend setup.

### What changed

- `components/ask-button.tsx` (new): one `AskButton` used everywhere. Renders
  both variants; CSS decides which shows, no user-agent sniffing, no window
  branching.
  - Touch (primary pointer coarse): label "Text me a question", href
    `PHONE_SMS`. Behavior unchanged from before.
  - Mouse/trackpad (hover + fine pointer): label "Ask me a question", opens a
    shadcn Dialog with a form.
  - Outline variant so booking stays the primary filled action. Same size.
- `app/globals.css`: added `.ask-touch` / `.ask-desktop` rules toggled by
  `(pointer: coarse)` vs `(hover: hover) and (pointer: fine)`. Unlayered so they
  override the button's inline-flex utility.
- `app/actions/ask.ts` (new): `sendQuestion` server action. Reuses the Resend
  client, the `onboarding@resend.dev` from address, and `EMAIL` as recipient
  (same as the workshop action). Subject "Website question from {name}", body
  has all fields, `replyTo` set when the contact looks like an email. Honeypot
  field plus length checks. No captcha.
- Form fields (16px text, visible labels, large targets): name, phone or email
  (one field), reply preference radios (Text default), question textarea, Send.
- Success: "Thank you. I'll be in touch soon, usually the same day." Error:
  "Something went wrong. Please call or text (707) 583-9472."
- Wired into hero (`app/page.tsx`), `components/primary-cta.tsx` (covers
  /about, /faq, /try, /what-is-feldenkrais), pricing, the `/book` card, and the
  last FAQ item. Plain-text number line under the buttons is unchanged.

### Verification

- `npx tsc --noEmit`: pass
- `pnpm build`: pass
- Desktop (live, Playwright): the dialog opens, Book is the dark filled button
  while Ask is the light outline button, a real submit returned success (Resend
  accepted the send to bendor.vered@gmail.com).
- Touch path: verified by DOM and CSS (sms link present with the right href, the
  coarse-pointer rule shows it and hides the dialog trigger). Not emulated on a
  physical touch device, so a quick phone check is still worth doing.
- No em dashes. No chat widget, auto-replies, or SMS service added.

## Manual to-do for Vered

- [ ] In Cal.com, hide or delete the free 15-minute event type so it is no
      longer bookable.
- [ ] In the Google Voice app, turn on text (SMS) notifications so the
      "Text me a question" messages reach you.

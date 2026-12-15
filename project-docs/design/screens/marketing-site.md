# Marketing site: screen spec (v0.1, static showcase)

**Goal:** someone who has never heard of MigiSpace understands in under a minute what it is, how it works for them, and how to get in touch.
**Audience:** land owners, investors, tenants/guests. Most will be on an Android phone on mobile data.
**Logo:** no logo yet. Use the text wordmark **Migi**<span>**Space**</span>, with "Migi" in blue and "Space" in teal-text, bold.

## Global layout (every page)
- **Header** (sticky): wordmark on the left, menu on the right. Menu: Home · How it works · Land owners · Investors · Tenants · About · Contact. Below 860px it collapses into a "Menu" button (≥44px) that opens a full-width list. The current page is underlined.
- **Footer**: wordmark + tagline, the same menu links, "© 2026 MigiSpace". The investor disclaimer line appears on every page.
- Max content width 1100px, 1rem side padding on mobile.

## Pages
| File | Purpose | Main sections |
|---|---|---|
| index.html | Explain the idea in one screen | Hero (tagline, one-line explanation, 2 CTAs) → "One plot. Three winners." 3 audience cards → 4-step "How it works" strip → pilot numbers → upcoming site → closing CTA |
| how-it-works.html | Step-by-step model | 4 numbered steps → "Where the rent goes" split diagram (tenant rent → land owner / investors / MigiS) → what containers can become → pilot site table |
| land-owners.html | Convince owners to list land | Benefits list → what we need (≥2,400 sq ft) → what you get (fixed rent, 5-year lease) → owner FAQ → CTA |
| investors.html | Explain the investment simply | Key terms card (₹5,00,000 ticket, 9% p.a. *target*, 5-year lock-in) → how returns are paid → risks in plain words → FAQ → disclaimer → CTA |
| tenants.html | Show the stay options | Unit types (room / workspace / short stay) → what's included → pilot pricing → FAQ → CTA |
| about.html | Build trust | Mission, founders (Anand, Prabhadevi), values, company status |
| contact.html | Capture leads | "I am a…" selector, name, phone, email, location, message → sends via the visitor's email app. Contact details are placeholders until Anand adds them |

## Components
- `btn` (blue, white text) and `btn--ghost` (blue outline), ≥44px tall.
- `card` (white, radius 14px, soft shadow), `steps` (numbered circles), `stat` (big number + label), `split` (rent-flow bars), `faq` (native `<details>`, which needs no JS).

## States
- Contact form: required-field browser validation. Success = the email app opens with the message pre-filled. If no email address is configured, show a notice.
- The menu works without JS on wide screens. On mobile, the button toggles the menu (aria-expanded).

## Accessibility & rules
- All text meets WCAG AA (contrast checked: blue/white 10.0, teal-text/white 5.0, muted/paper 7.1).
- Teal #0FA3A3 is decoration only.
- Indian number format throughout. Never write "guaranteed". Investor numbers are always labelled "target".
- Leave room for Tamil: no fixed-height text boxes.

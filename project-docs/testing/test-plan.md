# MigiSpace showcase site: test plan & release checklist (v0.1)

**Scope:** static marketing site in `docs/` (7 pages). No backend, forms open the visitor's email app.
**Environments:** Chromium (Playwright) at 360×740 (Android phone) and 1280×800 (desktop). Real-device checks on Android Chrome and iPhone Safari after go-live.

## Test cases
| ID | Feature | Steps | Expected | Priority | Result (2026-12-15) |
|---|---|---|---|---|---|
| T1 | Navigation | Open each page, follow every menu/footer/CTA link | No broken links, current page highlighted | High | Pass |
| T2 | Mobile menu | 360px wide → tap Menu | Menu opens, all 7 links visible, Esc/Close closes it | High | Pass |
| T3 | Layout | Load all pages at 360px and 1280px | No sideways scroll, nothing cut off | High | Pass |
| T4 | Tap targets | Measure buttons, menu links, FAQ toggles | ≥44px tall | Medium | Pass |
| T5 | Contrast | Check text/background pairs | WCAG AA (≥4.5:1) | Medium | Pass (lowest 4.71) |
| T6 | Wording | Search all pages for "guarantee" | Only in negative form ("not guaranteed") | High | Pass |
| T7 | Money format | Scan all ₹ amounts | Indian grouping (₹5,00,000) | Medium | Pass |
| T8 | SEO | Title ≤60, description ≤155, one h1 per page | All pages comply | Medium | Pass |
| T9 | Contact prefill | Open `contact.html?type=investor` | "I am a…" = Investor | Low | Pass |
| T10 | Contact send | Fill form → Send | Email app opens with message | High | **Blocked**: no contact email set yet (shows "being set up" notice) |
| T11 | JS errors | Console on all pages | No errors | High | Pass |
| T12 | Live site | After deploy, open the Pages URL on a phone | Loads over HTTPS, all pages work | High | Pending deploy |

## Open issues
- **B1 (major):** The contact form can't deliver leads until `MIGISPACE_CONTACT_EMAIL` is set in `docs/assets/js/main.js`. → developer, once Anand gives the address.
- **B2 (minor):** The investor disclaimer is a placeholder and needs legal review before promotion.

## Release checklist (deployer checks before shipping)
- [x] T1–T9, T11 pass
- [ ] T10: contact email configured (OK to ship as a showcase without it, since the form shows a notice)
- [ ] T12 after deploy

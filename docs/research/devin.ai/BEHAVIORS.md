# devin.ai Behaviors

## Global
- **Theme:** `theme-light` on `<html>` — light sections with dark text
- **Font:** Inter (400-700), IBM Plex Mono for code
- **Smooth scroll:** Native (no Lenis/Locomotive detected)
- **Body initial state:** Dark bg during preloader; transitions to light content

## Header (`#site-header`)
- **Position:** fixed, top: 3.75vh (desktop), z-index: 9993
- **Scroll behavior:** Color transitions over 0.5s; stays transparent on home hero
- **Nav items:** Product (dropdown), Solutions, Customers, Resources, Pricing
- **CTAs:** Contact sales, Download, Try Devin (primary blue button)
- **Mobile:** Hamburger menu opens full-screen overlay

## Hero (`#home-hero`)
- **Interaction model:** static (clone uses hero screenshot image)
- **Original:** WebGL canvas animation behind title
- **Title:** "Devin, the AI software engineer" — h1 at ~70px, "software engineer" in blue
- **Badge:** Pill announcement above title

## Build with Devin (`#home-cta`)
- **Logo grid:** 5-column grid of customer logos on gray cards
- **Click:** Opens customer case study overlay (Nubank etc.) — mock in clone
- **Button:** "Hear from our customers" / "FIND YOUR USE CASE"

## Use Cases (`#home-use-cases`)
- **Layout:** Bento grid — mixed card sizes
- **Cards:** PR review, Documentation, Code migration, Scheduled chores, Issue triage, And many others
- **Hover:** Subtle card elevation/shadow transitions
- **Background:** `--color-primary-04` (#e7e7e7)

## Learn & Work Together (`#home-bento`)
- **Background:** Dark `#1f1f1f`
- **Text color:** Light `#e7e7e7`
- **Layout:** 3 feature cards with UI screenshots
- **Accent:** "together" in blue gradient

## Integrations (`#home-integration`)
- **Desktop:** Animated grid of tool icons with "Build together with [Tool]" labels
- **Mobile:** Stacked cards with integration screenshots
- **Interaction:** Auto-cycling carousel of integration detail cards (GitHub, Linear, Slack)

## Footer (`#site-footer`)
- **CTA:** "Build more with Devin" + GET STARTED button
- **Enterprise card:** Right side promo
- **Bottom:** Privacy, Terms, social links (LinkedIn, X)

## Responsive Breakpoints
- Desktop: 1440px (12-column grid)
- Tablet: ~940px (layout shifts)
- Mobile: 390px (single column, stacked cards)

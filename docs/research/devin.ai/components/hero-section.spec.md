# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/devin.ai/full-page-desktop-1440.png`
- **Interaction model:** static (original uses WebGL canvas; clone uses hero screenshot)

## Text Content
- Badge: "Introducing Devin, the AI software engineer"
- Title: "Devin, the AI software engineer" — "software engineer" in #317cff
- h1 font-size: clamp(2.25rem, 1.5825rem + 2.8479vw, 4rem) (~70px at 1440px)

## Assets
- Hero image: `public/assets/images/home-hero/hero_new.webp` (2600×1500)

## Responsive
- Desktop: centered title + full-width hero image with rounded-2xl
- Mobile: stacked, reduced padding

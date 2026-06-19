# devin.ai Page Topology

## Overview
Single-page marketing site with fixed header, light-themed content sections, one dark section (Learn & work together), and footer CTA.

## Section Order (top to bottom)

| # | Section ID | Name | Interaction Model |
|---|-----------|------|-------------------|
| 1 | `#site-header` | Fixed navigation header | click-driven (dropdowns, mobile menu) |
| 2 | `#home-hero` | Hero with title + product screenshot | static (original uses WebGL canvas; clone uses hero image) |
| 3 | `#home-cta` | "Build with Devin" + customer logo grid | click-driven (opens customer overlay on logo click) |
| 4 | `#home-use-cases` | Use cases bento grid | static with hover on cards |
| 5 | `#home-bento` | "Learn & work together" dark section | static with layered images |
| 6 | `#home-integration` | Tool integrations carousel/grid | scroll-driven / time-driven carousel on desktop |
| 7 | `#site-footer` | Footer CTA + links | static with link hovers |

## Layout Structure
```
body
├── canvas#canvas (WebGL - omitted in clone)
├── div#ui
│   ├── header#site-header (fixed, z-index 9993, top: 3.75vh)
│   ├── div#viewport-wrapper
│   │   ├── div#pages-container
│   │   │   └── main page sections
│   │   └── footer#site-footer
```

## Z-Index Layers
- Header: 9993
- Overlays (customers, vimeo): above content
- Page sections: 1

## Dependencies
- Header overlays all sections
- Use cases section has light gray bg (`--color-primary-04`)
- Bento section has dark bg (`--color-bento-dark-bg`)

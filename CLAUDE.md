# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static NGO website for **Abhijeet Foundation** (`abhijeetfoundation.org`). Deployed via GitHub Pages. Full spec in `Context.md`.

## Tech Stack

**Zero dependencies, zero build step.** Three files only:
- `index.html` — single-page app with 14 sections, smooth-scroll navigation
- `style.css` — mobile-first, all styles
- `main.js` — all interactivity (no jQuery, no libraries)

Supporting files: `CNAME`, `.nojekyll`, `favicon.ico`, `README.md`

No npm, no bundler, no framework. Open `index.html` directly in a browser to develop.

## Brand

```
Colors: --navy #0B1F3A | --saffron #FF9933 | --gold #F5A623 | --cream #FDF8F0 | --text #2D3748
Fonts:  Playfair Display (headings) | Source Sans 3 (body) | Space Grotesk (stats)
```
Google Fonts CDN. Heroicons SVG inline. Unsplash URLs for images.

## JS Features (all in main.js)

1. Sticky nav — `.scrolled` class at 80px scroll
2. Smooth scroll — `scrollIntoView({ behavior: 'smooth' })`
3. Counter animation — Intersection Observer on `#impact`
4. Testimonial carousel — auto-advance 5s, pause on hover, manual dots
5. Student card filter — pure JS, filter by program tag
6. Mobile hamburger — toggles `nav-open` on `<body>`
7. Scroll reveal — IntersectionObserver adds `.visible` to `.reveal` elements
8. Lightbox — click gallery image → fullscreen overlay
9. Donation amount selector — active state toggle
10. Active nav link — highlight current section via scroll tracking

## Sections (smooth-scroll anchors)

`#home` → `#impact` → `#mission` → `#initiatives` → `#testimonials` → `#students` → `#donate` → `#gallery` → `#recognition` → `#visit` → `#contact` → `#newsletter` → footer

## Third-Party Integrations

- **Formspree** — contact + volunteer forms. Replace `REPLACE_WITH_FORM_ID` in `<form action>` attributes.
- **Razorpay** — payment button embed. Replace `pl_REPLACE_WITH_ACTUAL_ID` in `data-payment_button_id`.
- Both are placeholder-marked in the HTML for client to fill in post-deployment.

## Responsive Breakpoints

Mobile-first. Key breakpoints: 640 / 768 / 1024 / 1280px.
- Nav hamburger below 768px
- Impact grid: 2-col mobile → 4-col desktop
- Initiatives: 1-col mobile → 3-col desktop
- Students wall: 1-col → 2-col → 3-col

## Content

**107 student cards** (75 Indian, 32 international) in `#students` wall — each with avatar initials, name, location, year, program, and unique 1-line quote. Filter bar by program type.

**6 testimonials** in auto-scrolling carousel (3 visible on desktop).

**10 initiatives** in card grid.

## Constraints

- Lighthouse ≥ 90 across all metrics
- All images: `loading="lazy"` + meaningful `alt` text
- Color contrast ≥ 4.5:1
- `aria-label` on icon-only buttons; skip-to-content link at page top
- Semantic HTML throughout (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`)
- No external JS libraries whatsoever

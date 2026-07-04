# Deyan Infratech — Redesign Starter

A rebuilt version of deyan.in, based on research of the live site's content
(Home, About, Services, Projects) and a new visual system built for it.

## What's here

```
deyan-studio/
├── index.html        Home
├── about.html         About / leadership / offices
├── services.html      Services + testimonials
├── projects.html       Sectors, accomplishments, awards
├── css/styles.css     Design tokens + all component styles
├── js/main.js          Nav toggle, modal, footer injection, scroll reveal
└── assets/images/     Empty — drop real photography in here
```

Open `index.html` directly in a browser to preview — no build step required.

## Design direction — "the working blueprint"

The old site was a stock WordPress/Elementor template. This version is built
around Deyan's actual discipline — structural & architectural drawing — so
the UI borrows real drafting conventions instead of generic template motifs:

- **Palette** — blueprint navy (`#12233F`) + concrete paper (`#EEF0EC`) +
  safety-amber (`#E8A33D`) and rebar-rust (`#B1492E`) accents.
- **Type** — Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono
  (labels, stats, sheet numbers — the "drafting" voice).
- **Signature elements** — services are numbered like drawing sheets
  (S-01…S-08), the stat row reads like dimension callouts, the founder quote
  is stamped like a drawing approval, and the footer is styled as a real
  drawing title block. These all encode something true about the studio
  (they produce real technical drawings) rather than decorating for its own
  sake.

## Content

All copy (services, leadership bios, testimonials, accomplishments, office
addresses, award project names) was pulled directly from the live
deyan.in pages so the redesign is a faithful content carry-over, not
invented copy. A few things were intentionally **not** carried over 1:1 —
swap these in once you have the real assets:

1. **Photography** — hero image, project photos, and the four team photos
   are placeholder blueprint-grid boxes with a label (e.g. "Photo: Debarshi
   Sahoo"). The original image *files* live on deyan.in's server, so pull
   the actual files from Deyan (or re-shoot) rather than hot-linking their
   URLs — hot-linking is fragile and they may not want their bandwidth used.
2. **Client logos** — shown as placeholder slots. The old site's logo strip
   was actually a stock/template logo set (Castorama, Woolworths, REWE,
   Shoprite, Ocado etc.) that doesn't match Deyan's real client list —
   worth asking Deyan for their actual client logos rather than reusing it.
3. **Corporate Profile PDF** — `index.html` links to
   `assets/Deyan-Infratech-Company-Profile.pdf`; drop the real file there.
4. **Enquiry form** — currently front-end only (shows a success message on
   submit, no data is sent anywhere). Wire `js/main.js`'s submit handler to
   a real endpoint (Formspree, a serverless function, email API, etc.)
   before launch.
5. **Award project detail pages** (Encode Steel 2018, INSDAG 2019/2020/2022,
   Bridge Builder 2020) currently link to `#` — build these out as their
   own pages/case studies once you have write-ups and photos for each.

## Bringing this into Antigravity

This is plain HTML/CSS/JS so it should drop straight into most project
setups. Two easy paths:

- **Keep it static** — copy the three folders + four HTML files as-is;
  works with any static host (Vercel, Netlify, GitHub Pages).
- **Componentize it** — if your Antigravity project is React/Next/Vite
  based, the header, footer, hero, service-card, award-sheet and
  testimonial blocks are already visually self-contained sections in the
  HTML — each maps cleanly to one component. `styles.css`'s custom
  properties (`:root { --ink, --amber, ... }`) can be copied in wholesale
  as your design-token layer regardless of framework.

## Accessibility / quality baseline

- Responsive down to ~360px (nav collapses to a slide-out menu).
- Visible focus rings on all interactive elements.
- Respects `prefers-reduced-motion` (scroll-reveal and smooth-scroll are
  disabled for users who ask for it).

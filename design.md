# Strata — Design System

Recreated in the visual style of hirelandmark.com, rebranded as **Strata**.

## Brand

Strata — property intelligence platform for commercial real estate. Structural, sharp, IPO-track feel (Stripe/Ramp/Linear/Vanta energy).

## Colors

- `--bg`: #0a1015 (near-black navy, primary background)
- `--bg-pure`: #000000 (deep black sections)
- `--surface`: #12181d (card/panel background, slightly lifted off bg)
- `--surface-2`: #1a2128 (hover/lifted surface)
- `--border`: #232b32 (hairline borders on dark)
- `--text-primary`: #ffffff
- `--text-secondary`: #cecfd0
- `--text-muted`: #6c6d80 / #3d4145
- `--accent-blue`: #0000ee → used sparingly for links/highlights, we shift to a refined electric blue `#3b6cf6` for buttons/accents (sharper than raw web-blue)
- `--surface-light`: #f7f8fa (only used in light inverted sections, e.g. "why us" comparison table)
- Risk colors (product UI only): danger `#ef4444`, warning `#f59e0b`, safe `#22c55e`

## Typography

- Display/headline font: **"LT Remark"-style** → substitute with **"Fraunces"** or **"Instrument Serif"** (elegant serif for big display headlines) — use **"Newsreader"** as the closest free Google Font match for a refined serif display voice.
- Body/UI font: **Inter** (400/500/600), **Inter Display** for large numeric stats.
- Hierarchy: massive serif headlines (56–88px) paired with small uppercase tracked-out eyebrow labels (12px, letter-spacing 0.15em, muted color) above each section.
- Body copy: 16–18px, line-height 1.6, `--text-secondary`.

## Layout

- Max content width: 1200px, generous side padding (24px mobile, 80px+ desktop).
- Sections separated by large vertical rhythm (120–160px padding).
- Hero: full-bleed dark background, centered serif headline, subtext, single pill CTA "Talk to us".
- Floating data-tag pills (e.g. "Co-tenancy", "Termination Rights", "Permitted Use", "TI Allowance") drifting/orbiting as decorative elements around the "Ingest/Orchestrate/Optimize" section — subtle bespoke motion.
- 3-step workflow row (Ingest → Orchestrate → Optimize) as horizontal tabs/cards.
- Benefits grid: 3x2 icon + heading + short copy cards on subtle bordered panels.
- "Who we serve" tab list (Acquisitions & Disposition, Development, Asset Management, etc.)
- Comparison block: two columns — "General AI Tools (alone)" vs "Strata" — light inverted panel with checkmarks/x-marks.
- Testimonial cards with big stat callouts (100+, 5X) next to quote.
- Footer: minimal, single row, dark, small links + copyright.

## Components

- Buttons: pill-shaped, solid off-white/blue on dark bg, dark text; ghost/outline variant with hairline border for secondary actions.
- Cards: `--surface` bg, 1px `--border`, 16px radius, soft inner glow on hover.
- Badges/pills: rounded-full, `--surface-2` bg, small caps text, used for the floating clause tags.
- Chat tool bubbles: user bubble = accent-blue tinted, right-aligned; AI bubble = surface panel, left-aligned, with inline citation chips linking to highlighted PDF region.
- Risk score badges: colored dot + label (High/Medium/Low risk) pill.

## Motion

- One staggered fade/slide-up on hero load.
- Floating pills have a slow autonomous drift animation (CSS keyframes, randomized delay/duration).
- Section reveal on scroll (fade + translateY 20px), IntersectionObserver-driven, no more than once per section.

## Product UI (App, post-landing)

- Left sidebar: Dashboard, Leases, Chat, Critical Dates, Reports, Settings.
- Lease workspace: split view — left = PDF viewer with highlighted spans (yellow/blue highlight overlays tied to citations), right = chat panel to ask questions about the lease.
- Dashboard: portfolio table (property, tenant, expiration, risk score chips), upcoming critical dates timeline, risk overview donut/summary cards.
- Keep dark theme consistent between marketing site and app — same background/surface tokens carry through so the product feels like one brand.

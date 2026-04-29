# BOLT FITNESS — Cinematic Gym Website

A high-end, cinematic landing site for **BOLT FITNESS**, Morocco's elite gym. Built with Next.js 14, Tailwind CSS, Framer Motion, and Lenis smooth scroll.

## Tech

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — custom dark/red brand tokens
- **Framer Motion** — entrance, scroll, and parallax animations
- **Lenis** — buttery smooth scrolling
- **lucide-react** — icons

## Sections

1. **Hero** — full-screen parallax background, animated "UNLEASH YOUR POWER" headline, dual CTA, scroll indicator, live status pill
2. **Marquee** — infinite tagline strip
3. **About** — image stack + four pillars grid
4. **Experience** — three full-bleed parallax chapters (Premium Equipment / Elite Environment / Serious Results)
5. **Programs** — Strength, Cardio, Coaching, Group Classes (hover glow cards)
6. **Motivation** — "NO EXCUSES. JUST RESULTS." parallax statement
7. **Gallery** — Instagram-style grid with hover zoom + red glow
8. **Pricing** — Basic / Premium (highlighted) / Elite cards
9. **Contact** — phone, opening hours, WhatsApp, Instagram, dark Google Maps embed, floating WhatsApp button
10. **Footer** — giant BOLT mark, nav, contact

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
npm start
```

## Project structure

```
boltgym1/
├── app/
│   ├── layout.tsx       # Fonts, metadata, loader, smooth scroll
│   ├── page.tsx         # Section composition
│   └── globals.css      # Tailwind + brand utilities
├── components/
│   ├── SmoothScroll.tsx # Lenis wrapper + anchor scroll
│   ├── Loader.tsx       # Brand intro animation
│   ├── Navbar.tsx       # Sticky transparent → solid navbar
│   ├── Hero.tsx         # Full-screen parallax hero
│   ├── Marquee.tsx      # Infinite tagline
│   ├── About.tsx        # Image + pillars
│   ├── Experience.tsx   # Parallax chapters
│   ├── Programs.tsx     # Hover-glow cards
│   ├── Motivation.tsx   # Big statement
│   ├── Gallery.tsx      # Photo grid
│   ├── Pricing.tsx      # Membership cards
│   ├── Contact.tsx      # Info + map + WhatsApp
│   └── Footer.tsx
├── lib/
│   └── site.ts          # Brand info, hours, links
├── public/images/       # Gym photos (real BOLT photos)
└── tailwind.config.ts
```

## Brand info

| Field    | Value                                          |
| -------- | ---------------------------------------------- |
| Phone    | 08 08 52 79 47                                 |
| Mon–Fri  | 8h00 — 22h30                                   |
| Saturday | 8h00 — 21h00                                   |
| Sunday   | 10h00 — 18h00                                  |
| Instagram| @theboltgym                                    |
| Maps     | maps.app.goo.gl/BF4u55HUWKv1Hdc97              |

Edit [lib/site.ts](lib/site.ts) to change any of these globally.

## Customisation tips

- **Colors** — edit the `bolt` palette in [tailwind.config.ts](tailwind.config.ts).
- **Add a hero video** — in [components/Hero.tsx](components/Hero.tsx), replace the `<Image>` block with a `<video autoPlay muted loop playsInline>`.
- **Swap photos** — drop new files into [public/images/](public/images/) and update the `src` paths.
- **Tune scroll feel** — adjust `duration` and `easing` in [components/SmoothScroll.tsx](components/SmoothScroll.tsx).

## Performance notes

- Hero image uses `priority` + AVIF/WebP formats.
- All other sections use Next/Image with responsive `sizes`.
- Animations are GPU-friendly (transform/opacity only).
- Lenis is destroyed on unmount; RAF cancelled cleanly.

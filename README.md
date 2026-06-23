# BE3 Global

The holding company website for **BE3 Global** — parent to Century 21 BE3,
Empower AI, PropChat, and BE3 Labs. A dark, modern, parallax-driven single-page
site inspired by the VaynerX family-of-companies layout.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for parallax, scroll reveals, and entrance animations
- **Lenis** for momentum smooth-scrolling
- Canvas particle field, custom animated cursor, 3D tilt cards

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    layout.tsx              Root layout, fonts, smooth scroll + cursor providers
    page.tsx                Single-page composition
    globals.css             Global styles, utilities, keyframes
  components/
    Navbar.tsx              Scroll-aware sticky nav
    HeroSection.tsx         Parallax hero + particle background
    CompaniesSection.tsx    Section wrapper with scroll reveal
    CompanyCard.tsx         Glassmorphism card with 3D tilt + spotlight
    BE3LabsSection.tsx      Parallax grid + typewriter headline
    Footer.tsx              Contact + brand links
    CustomCursor.tsx        Animated cursor dot (desktop only)
    ParticleBackground.tsx  Canvas particle field
    Logo.tsx                Logo image with wordmark fallback
    Typewriter.tsx          Scroll-triggered typewriter text
    SmoothScrollProvider.tsx
  hooks/
    useSmoothScroll.ts      Lenis instance
    useMousePosition.ts     Global mouse tracking
  lib/
    companies.ts            Portfolio company data
public/
  images/                   Logo assets (see images/README.md)
```

## Brand Links

| Company | Links to |
|---------|----------|
| Century 21 BE3 | https://joinc21be3.com |
| Empower AI | https://getempowerai.com |
| PropChat | https://getpropchat.com |
| BE3 Labs | internal `#be3-labs` section |

## Adding Logos

Drop logo files into `public/images/` (see `public/images/README.md` for exact
filenames). The site swaps in images automatically and falls back to text
wordmarks when files are absent.

## Deploy

Optimized for [Vercel](https://vercel.com). Push to GitHub and import the repo,
or run `npm run build && npm run start`.

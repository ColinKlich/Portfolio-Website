# colinklich.com

Personal site for Colin Klich: software projects, books, content, and contact. Live at [colinklich.com](https://www.colinklich.com/).

![Screenshot of the site](./Images/readme-img.png)

## Design

The page is one long scroll of liquid-glass panels over a fixed background scene. A Yamaha R1 in racing blue rides a minimal road in the lower middle of the screen and moves left to right as you scroll through the page.

Scroll speed acts as the throttle. The bike cruises in first gear while you read and shifts up as you scroll faster. A tachometer in the bottom-right corner shows RPM, the current gear, and speed. The RPM falls on each upshift, and shift lights flash near the redline. On phones the dial collapses into a small pill so it doesn't cover content.

Light and dark themes follow the system setting and can be toggled from the nav. With `prefers-reduced-motion` turned on, the bike stays parked and the tachometer is hidden.

## Stack

- Next.js 16 (App Router, single statically prerendered page)
- React 19, TypeScript
- Plain CSS with design tokens in `src/app/globals.css`; Tailwind is installed for one-off utilities
- Lucide icons
- Hosted on Vercel

## Project layout

```
src/
  app/
    layout.tsx       fonts, metadata, theme boot script
    page.tsx         section order
    globals.css      tokens, glass, scene, tachometer, sections
    sitemap.ts
    manifest.ts
  components/
    Ride.tsx         background scene + tachometer, one rAF loop
    Effects.tsx      scroll reveals, glass highlight
    Navbar.tsx       nav, theme toggle, mobile menu
    Hero.tsx, Work.tsx, Books.tsx, ContentHub.tsx, SaaS.tsx, About.tsx, Contact.tsx, Footer.tsx
  content/
    site.ts          links, projects, books, videos (edit copy here)
public/
  images/r1.webp     the bike
  ColinKlichResume.pdf
```

Most copy changes only touch `src/content/site.ts`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

## Deployment

Vercel builds and deploys every push to `main`.

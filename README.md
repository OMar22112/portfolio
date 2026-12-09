# Omar Abo-Elmaaty, Portfolio

Personal portfolio of Omar Abo-Elmaaty, full-stack engineer.

Live: https://portfolio-azure-eight-54.vercel.app

## How it is built

- Next.js 14 (App Router) and TypeScript. Dark only.
- Fonts through `next/font/google`: Big Shoulders Display, Schibsted Grotesk, Martian Mono.
- Plain CSS in `app/globals.css`.
- `components/Shader.tsx`: full-page WebGL background. Each section's `data-fx` sets its mood.
- `components/Motion.tsx`: GSAP, ScrollTrigger and Lenis. Pinned agent chapters and a horizontal wall of client sites on desktop, unpinned scroll timelines on phones.
- All content is server-rendered and readable without JavaScript. With reduced motion the page is static and the shader shows one still frame. Without WebGL the plain dark background shows.
- `lib/data.ts` holds every fact on the site: profile, `agents`, `clientSites`, `apps`. Screenshots live in `public/images`.
- Share card and icons are generated in `app/opengraph-image.tsx`, `app/icon.tsx` and `app/apple-icon.tsx` (generated at build time).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |

Deployed on Vercel from `main`.

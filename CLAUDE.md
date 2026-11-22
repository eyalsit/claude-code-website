# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page Hebrew (`lang="he" dir="rtl"`) marketing site for Rom Advanced Services (www.rom-as.com): Next.js 15 App Router, React 19, TypeScript strict, Tailwind v4, deployed to Vercel. Not a git repo. Not yet deployed.

## Commands

- `npm run dev` – dev server
- `npm run build` / `npm start` – production build / serve
- `npm run typecheck` – `tsc --noEmit` (there is no linter configured)
- `npm test` – Vitest unit tests (`tests/unit/**`); single file: `npx vitest run tests/unit/links.test.ts`; single test: `-t "name"`
- `npm run test:e2e` – Playwright; its `webServer` runs `npm run build && next start -p 3100` (reuses a server already on 3100). Projects: desktop 1440×900, mobile (Pixel 7), webkit-mobile (iPhone 13). Single test: `npx playwright test --project=desktop -g "accessibility"`
- After changing code, stop any stale `next start` on port 3100 (`pkill -f "next start"`) or E2E will test the old build.

## Architecture

- **Content/config is centralized**: `src/config/site.ts` holds contact details (env-driven via `NEXT_PUBLIC_*`, see `.env.example`), the service list, and `SERVICE_VALUES` (the Hebrew strings that double as form option values and the Zod enum). `src/config/testimonials.ts` holds testimonials. Phone/WhatsApp/socials/testimonials are **placeholders** pending real values.
- **Server vs client split**: sections (`Hero`, `Services`, `Sections.tsx`, `Trust`, `Faq`, `Contact`, `Footer`) are server components. Interactive pieces are `"use client"`: `Header` (drawer), `ContactForm`, `VideoShowcase`, `MobileBar`, and the link helpers in `components/ui.tsx`. Do not put shared constants (e.g. `btn` class strings) in a `"use client"` file – server components get an undefined client reference. They live in `components/buttonStyles.ts`.
- **CTA wiring**: `CtaLink` (scroll to `#contact`, focus `#cf-name`), `TrackedLink` (tel/WhatsApp + analytics), and `ServiceSelectLink` live in `ui.tsx`. Service cards preselect the form dropdown by dispatching a `select-service` window `CustomEvent` that `ContactForm` listens for.
- **Contact flow**: `lib/contactSchema.ts` (Zod, Israeli phone regex, honeypot field `website`) is shared by the client form and `app/api/contact/route.ts`. The route returns a silent 200 on honeypot, rate-limits per IP (`lib/rateLimit.ts`, in-memory), and sends via Resend; it returns 500 if `RESEND_API_KEY` / `CONTACT_TO_EMAIL` are unset.
- **Video reveal**: `hooks/useInView.ts` (IntersectionObserver) drives `data-revealed` on the `[data-reveal]` wrapper (CSS in `globals.css`, disabled under `prefers-reduced-motion`) and separately play/pause of the `<video>`. E2E tests assert on `data-revealed`.
- **Analytics**: `@vercel/analytics` / speed-insights render only when `process.env.VERCEL` is set (otherwise they 404 locally and fail the no-console-errors test). Events go through `lib/analytics.ts`.

## Conventions

- Use Tailwind logical utilities (`ms-*`, `me-*`, `start-*`, `end-*`, `text-start`) – never physical left/right – for RTL correctness.
- Color tokens are in `@theme` in `src/app/globals.css`. The WhatsApp/success green is `#047857` (not the PRD's `#059669`) because white text on `#059669` fails WCAG AA; axe runs in E2E and fails on serious/critical violations.
- Media in `public/` are processed derivatives. The originals (`pic1-3.jpg`, `video.mp4`) at the repo root are source files; `pic1.jpg` was a style reference only and is not rendered. The video was transcoded with ffmpeg (not installed system-wide; `ffmpeg-static` via npm was used from a temp dir).

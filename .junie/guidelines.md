# Project Guidelines

## Tech Stack
- Next.js (App Router) with TypeScript (`strict: true`)
- Tailwind CSS + shadcn/ui components (`@/components/ui`)
- Framer Motion for subtle, crisp animations (`prefers-reduced-motion` respected)
- Lucide React for icons

## Design System & Aesthetic
- Dark-first developer aesthetic (Linear / Vercel / Raycast style).
- Background: `#09090B` (zinc-950), Card surfaces: `#18181B` (zinc-900/50) with `1px solid` `border-zinc-800`.
- Typography: Clean sans-serif for headings/body, monospace (`font-mono`) for tech tags, metrics, and status badges.
- Avoid generic gradients, heavy drop shadows, or cluttered animations.

## Coding Conventions
- Keep all static profile data, project metadata, and social links centralized in `src/lib/data.ts`.
- Use Server Components by default; add `"use client"` only to interactive leaf components (CommandMenu, Framer Motion wrappers, AI chat widget).
- All external links must include `target="_blank" rel="noopener noreferrer"`.

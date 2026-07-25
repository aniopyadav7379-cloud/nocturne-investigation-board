# Nocturne — Intelligence Investigation Board

A premium, animated SaaS frontend for an investigation-management platform.
Built with React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Recharts.
100% client-side — no backend, no external APIs.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- `src/components` — Sidebar, Topbar, CustomCursor, Background (aurora/grid/noise),
  CommandPalette (⌘K), MobileNav, StatCard
- `src/pages`
  - `Dashboard.tsx` — hero + stat cards + progress donut + activity feed + intake chart
  - `Cases.tsx` — drag-and-drop Kanban case management
  - `EvidenceBoard.tsx` — infinite pan/zoom canvas with linkable evidence nodes
  - `Graph.tsx` — live force-directed relationship graph
  - `Timeline.tsx` — animated horizontal investigation timeline
  - `Analytics.tsx` — animated charts (pie, bar, line, horizontal bar)
- `src/data/mockData.ts` — all mock datasets (cases, evidence, links, timeline, activity)

## Notes

- Custom cursor is disabled automatically on touch devices and narrow viewports.
- Respects `prefers-reduced-motion`.
- All colors/spacing driven by the `@theme` token block in `src/index.css`.

## v2 additions

- Route-level code splitting (`React.lazy` + `Suspense`) — cut the main bundle from ~793KB to ~339KB, with each page (and heavy deps like Recharts) loading on demand behind a shimmer skeleton (no spinners).
- Fully wired global search in the topbar: typing filters live across cases and evidence, with a dropdown that jumps you to the right page.
- New **Settings** page: profile, appearance (theme/accent/reduced motion), notification toggles, security, and a keyboard-shortcuts reference. Reachable from the sidebar gear icon or the topbar avatar.
- Evidence Board inspector panel: selecting a node (in Select mode) opens a detail drawer with its metadata and a live list of its connections, each clickable to jump to that node.

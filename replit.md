# two dots

This workspace contains a premium monochrome gallery of looping two-dot loading animations for designers and developers.

## Run & Operate

- `pnpm install` — install workspace dependencies
- `pnpm --filter @workspace/two-dots run dev` — run the gallery
- `pnpm --filter @workspace/two-dots run typecheck` — typecheck the gallery
- `pnpm --filter @workspace/two-dots run build` — build the gallery
- `pnpm run typecheck` — typecheck all workspace packages
- `pnpm run build` — typecheck and build all workspace packages

The two-dots gallery is a frontend-only app and does not require a database or API connection.

## Stack

- pnpm workspaces
- React and TypeScript
- Vite
- Framer Motion
- Tailwind CSS
- Google Sans typography

## Where things live

- `artifacts/two-dots/src/pages/home.tsx` — gallery layout, filters, size control, copy actions, and logo behavior
- `artifacts/two-dots/src/spinners/` — the 15 reusable spinner implementations
- `artifacts/two-dots/src/index.css` — global palette, typography, and base styles
- `artifacts/two-dots/.replit-artifact/artifact.toml` — artifact preview and publishing configuration
- `artifacts/mockup-sandbox/` — earlier visual exploration tooling
- `artifacts/api-server/` — separate workspace API service

## Architecture decisions

- The gallery keeps animation source in individual spinner components and imports the same source as raw text for copy actions.
- The public gallery has no runtime backend or persistent state.
- The visual system uses a monochrome palette, Google Sans, high contrast, and a compact radius scale.
- Preview stages use a fixed 80px spinner geometry scaled to the selected display size.

## Product

two dots helps designers and developers browse, compare, and copy minimal loading animations for AI interfaces and other loading states. Visitors can filter animations by mood, change preview size, inspect the animation in context, and copy the React source.

## User preferences

- Keep the interface minimal, monochrome, technical, and high contrast.
- Prefer subtle interaction feedback over attention-grabbing motion.
- Keep spacing, panel gaps, and outer insets consistent.
- Use Google Sans throughout the product UI.

## Gotchas

- Vite requires `PORT` and `BASE_PATH` to be present when running the artifact.
- The app is served through the artifact workflow rather than from a root-level server.
- Changes to spinner geometry should be checked against both the live preview and copied raw source.

## Pointers

- The public demo and setup instructions are in `README.md`.

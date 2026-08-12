# two dots

A curated gallery of looping two-dot loading animations for designers and developers building AI and loading states.

## Live demo

[Open two dots](https://two-dots.replit.app)

## Highlights

- 15 minimal, looping two-dot animations
- Combined mood and use-case filters for calm, playful, rhythmic, tension, loading, and agent thinking
- Adjustable preview sizes from 24px to 64px
- Syntax-highlighted, copy-ready React component source for every animation
- Monochrome, high-contrast interface built for quick browsing
- Desktop-inspired responsive controls for phone browsing
- A logo mark that previews a random collection animation on hover

## Built with

- React
- TypeScript
- Vite
- Framer Motion
- Tailwind CSS

## Run locally

This repository uses a pnpm workspace. From the repository root:

```bash
pnpm install
pnpm --filter @workspace/two-dots run dev
```

To typecheck or build the gallery:

```bash
pnpm --filter @workspace/two-dots run typecheck
pnpm --filter @workspace/two-dots run build
```

The gallery source lives in [`artifacts/two-dots`](./artifacts/two-dots).

## Project structure

```text
artifacts/
├── two-dots/        # gallery application
├── api-server/      # workspace API service
└── mockup-sandbox/  # design mockup tooling
```

## License

MIT
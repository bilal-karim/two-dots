# two dots

A curated gallery of looping two-dot loading animations for designers and developers building AI and loading states.

## Live demo

[Open two dots](https://two-dots.replit.app)

## Highlights

- 15 minimal, looping two-dot animations
- Combined mood and use-case filters for calm, playful, rhythmic, tension, loading, and agent thinking
- Adjustable preview sizes from 24px to 64px
- Copy-ready React components for every animation, with Tailwind and plain-CSS options
- Self-contained component exports with `size`, `color`, `className`, and `paused` props
- Reduced-motion aware animations for respectful defaults
- Monochrome, high-contrast interface built for quick browsing
- Desktop-inspired responsive controls for phone browsing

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

## Use a loader in your app

### Copy a standalone component

Open a loader's **View code** panel and choose the implementation that matches your project:

- **React + Framer Motion + Tailwind** keeps the compact utility-class implementation.
- **React + Framer Motion + plain CSS** includes its own small stylesheet and works without Tailwind.

Both options require Framer Motion:

```bash
pnpm add framer-motion
```

The copied component is self-contained and accepts these optional props:

```tsx
<ChaseLoader size={48} color="currentColor" className="my-loader" paused={false} />
```

It automatically respects a visitor's reduced-motion preference.

## Project structure

```text
artifacts/
├── two-dots/        # gallery application
├── api-server/      # workspace API service
└── mockup-sandbox/  # design mockup tooling
```

## License

MIT
# two dots loaders

Reusable React versions of the two dots loading animations.

## Install inside this workspace

```bash
pnpm --filter <your-workspace-package> add @workspace/two-dots-loaders
```

The package has peer dependencies on `react` and `framer-motion`.

## Use a loader

```tsx
import { ChaseLoader } from '@workspace/two-dots-loaders';

export function SavingState() {
  return <ChaseLoader size={40} color="rebeccapurple" />;
}
```

Every loader accepts `size`, `color`, `className`, and `paused`. Motion pauses
automatically when a visitor prefers reduced motion.

## Entry points

- `@workspace/two-dots-loaders` — default React exports.
- `@workspace/two-dots-loaders/plain-css` — the same CSS-independent exports.
- `@workspace/two-dots-loaders/tailwind` — the same API for Tailwind-based projects.

The library uses inline geometry and color styles, so it does not require a
Tailwind scan path or separate stylesheet. For source-level Tailwind or
standalone plain-CSS component copies, use the gallery’s **View code** panel.

## Release

This package is versioned and buildable in the workspace. Before releasing it
to a public registry, change the workspace-only package name to an owned npm
scope and publish using the organization’s normal registry credentials.
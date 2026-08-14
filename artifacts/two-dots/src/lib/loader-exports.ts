export type LoaderExportVariant = 'tailwind' | 'css';

export type LoaderExportDetails = {
  code: string;
  filename: string;
  label: string;
  requirements: string[];
};

const SELF_CONTAINED_IMPORTS = `import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type TargetAndTransition,
  type Transition,
} from 'framer-motion';

type PausableMotionProps = Omit<HTMLMotionProps<'div'>, 'animate' | 'transition' | 'ref'> & {
  paused: boolean;
  animation: TargetAndTransition;
  transition: Transition;
};

function PausableMotion({
  paused,
  animation,
  transition,
  ...props
}: PausableMotionProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<ReturnType<typeof animate> | null>(null);
  const animationRef = useRef(animation);
  const transitionRef = useRef(transition);
  const pausedRef = useRef(paused);
  const prefersReducedMotion = useReducedMotion();
  pausedRef.current = paused;

  useEffect(() => {
    const element = elementRef.current;
    if (!element || prefersReducedMotion) return;

    const playback = animate(element, animationRef.current, transitionRef.current);
    playbackRef.current = playback;

    if (pausedRef.current) playback.pause();

    return () => {
      playback.stop();
      playbackRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const playback = playbackRef.current;
    if (!playback || prefersReducedMotion) return;

    if (paused) playback.pause();
    else playback.play();
  }, [paused, prefersReducedMotion]);

  return <motion.div {...props} ref={elementRef} />;
}

export type LoaderProps = {
  /** Rendered square size in pixels. */
  size?: number;
  /** Any CSS color value for both dots. */
  color?: string;
  /** Extra classes applied to the outer wrapper. */
  className?: string;
  /** Stops the animation without unmounting it. */
  paused?: boolean;
};
`;

const PLAIN_CSS = `.td-inline-flex { display: inline-flex; }
.td-relative { position: relative; }
.td-absolute { position: absolute; }
.td-flex { display: flex; }
.td-w-full { width: 100%; }
.td-h-full { height: 100%; }
.td-w-80 { width: 80px; }
.td-h-80 { height: 80px; }
.td-w-8 { width: 8px; }
.td-h-8 { height: 8px; }
.td-items-center { align-items: center; }
.td-items-start { align-items: flex-start; }
.td-justify-center { justify-content: center; }
.td-rounded-full { border-radius: 9999px; }
.td-bg-current { background-color: currentColor; }
.td-bottom-0 { bottom: 0; }
.td-left-10 { left: 10px; }
.td-left-15 { left: 15px; }
.td-left-24 { left: 24px; }
.td-right-10 { right: 10px; }
.td-right-15 { right: 15px; }
.td-right-24 { right: 24px; }
.td-left-half { left: 50%; }
.td-translate-x-half { transform: translateX(-50%); }
.td-mt-10 { margin-top: 10px; }
.td-mt-12 { margin-top: 12px; }
.td-gap-4 { gap: 1rem; }
.td-gap-5 { gap: 1.25rem; }
.td-gap-6 { gap: 1.5rem; }
.td-gap-8 { gap: 8px; }
.td-gap-10 { gap: 2.5rem; }`;

const PLAIN_CLASS_NAMES: Record<string, string> = {
  'absolute': 'td-absolute',
  'bg-current': 'td-bg-current',
  'bottom-0': 'td-bottom-0',
  'flex': 'td-flex',
  'gap-10': 'td-gap-10',
  'gap-4': 'td-gap-4',
  'gap-5': 'td-gap-5',
  'gap-6': 'td-gap-6',
  'gap-[8px]': 'td-gap-8',
  'h-[80px]': 'td-h-80',
  'h-[8px]': 'td-h-8',
  'h-full': 'td-h-full',
  'items-center': 'td-items-center',
  'items-start': 'td-items-start',
  'justify-center': 'td-justify-center',
  'left-[10px]': 'td-left-10',
  'left-[15px]': 'td-left-15',
  'left-[24px]': 'td-left-24',
  'left-1/2': 'td-left-half',
  'mt-[10px]': 'td-mt-10',
  'mt-[12px]': 'td-mt-12',
  'relative': 'td-relative',
  'right-[10px]': 'td-right-10',
  'right-[15px]': 'td-right-15',
  'right-[24px]': 'td-right-24',
  'rounded-full': 'td-rounded-full',
  '-translate-x-1/2': 'td-translate-x-half',
  'w-[80px]': 'td-w-80',
  'w-[8px]': 'td-w-8',
  'w-full': 'td-w-full',
};

function addStandardProps(source: string): string {
  const signature = source.match(
    /export default function (\w+)\(\{ paused = false \}: \{ paused\?: boolean \}\) \{/,
  );

  if (!signature) {
    throw new Error('This loader does not match the expected export shape.');
  }

  const componentName = `${signature[1]}Loader`;
  const withSignature = source.replace(
    signature[0],
    `export default function ${componentName}({
  size = 80,
  color = 'currentColor',
  className = '',
  paused = false,
}: LoaderProps) {`,
  );

  const rootPattern = /<div className="relative w-\[80px\] h-\[80px\] flex items-center justify-center([^"]*)">/;
  const rootMatch = withSignature.match(rootPattern);

  if (!rootMatch) {
    throw new Error('This loader does not have the expected root wrapper.');
  }

  const withScaledRoot = withSignature.replace(
    rootPattern,
    `<div className={\`inline-flex \${className}\`} style={{ width: size, height: size, color, alignItems: 'center', justifyContent: 'center' }}>
      <div className="relative w-[80px] h-[80px] flex items-center justify-center${rootMatch[1]}" style={{ flex: '0 0 80px', transform: \`scale(\${size / 80})\`, transformOrigin: 'center' }}>`,
  );

  const closingRoot = '\n    </div>\n  );\n}';
  const closingIndex = withScaledRoot.lastIndexOf(closingRoot);

  if (closingIndex === -1) {
    throw new Error('This loader does not have the expected closing wrapper.');
  }

  return `${withScaledRoot.slice(0, closingIndex)}
      </div>${withScaledRoot.slice(closingIndex)}`;
}

function createTailwindSource(source: string): string {
  const withoutGalleryImport = source.replace(
    /import \{ PausableMotion \} from '@\/components\/pausable-motion';\n\n/,
    SELF_CONTAINED_IMPORTS,
  );

  if (withoutGalleryImport === source) {
    throw new Error('This loader is missing its expected gallery-only import.');
  }

  return addStandardProps(withoutGalleryImport).replaceAll('bg-foreground', 'bg-current');
}

function createPlainCssSource(tailwindSource: string): string {
  const withPlainRoot = tailwindSource.replace(
    'className={`inline-flex ${className}`}',
    'className={`td-inline-flex ${className}`}',
  );
  const withPlainClasses = withPlainRoot.replace(
    /className="([^"]+)"/g,
    (_, classNames: string) => {
      const plainClasses = classNames
        .split(/\s+/)
        .map((className) => PLAIN_CLASS_NAMES[className] ?? className)
        .join(' ');

      return `className="${plainClasses}"`;
    },
  );
  const withStyleDeclaration = withPlainClasses.replace(
    'export type LoaderProps',
    `const twoDotsLoaderStyles = \`${PLAIN_CSS}\`;

export type LoaderProps`,
  );
  const withStyleTag = withStyleDeclaration.replace(
    '  return (\n',
    '  return (\n    <>\n      <style>{twoDotsLoaderStyles}</style>\n',
  );

  return withStyleTag.replace(
    '\n  );\n}',
    '\n    </>\n  );\n}',
  );
}

export function getLoaderExport(
  source: string,
  variant: LoaderExportVariant,
): LoaderExportDetails {
  const tailwindSource = createTailwindSource(source);
  const code = variant === 'tailwind'
    ? tailwindSource
    : createPlainCssSource(tailwindSource);

  return {
    code,
    filename: variant === 'tailwind' ? 'loader.tsx' : 'loader.tsx',
    label: variant === 'tailwind'
      ? 'React + Framer Motion + Tailwind'
      : 'React + Framer Motion + plain CSS',
    requirements: variant === 'tailwind'
      ? ['npm install framer-motion', 'Tailwind CSS must be configured in your app.']
      : ['npm install framer-motion', 'No CSS framework required. The component includes its own styles.'],
  };
}
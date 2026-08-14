import type { CSSProperties, ReactNode } from 'react';
import { PausableMotion } from './motion.js';

export type LoaderProps = {
  /** Rendered square size in pixels. */
  size?: number;
  /** Any CSS color value applied to both dots. */
  color?: string;
  /** Extra classes applied to the outer wrapper. */
  className?: string;
  /** Pauses the current animation without unmounting it. */
  paused?: boolean;
};

type FrameProps = LoaderProps & {
  children: ReactNode;
  label: string;
};

const dotStyle: CSSProperties = {
  position: 'absolute',
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: 'currentColor',
};

function Dot({ style }: { style?: CSSProperties }) {
  return <span style={{ ...dotStyle, ...style }} />;
}

function Frame({
  children,
  className = '',
  color = 'currentColor',
  label,
  size = 80,
}: FrameProps) {
  return (
    <span
      aria-label={`${label} loading`}
      className={`two-dots-loader ${className}`}
      role="status"
      style={{
        alignItems: 'center',
        color,
        display: 'inline-flex',
        height: size,
        justifyContent: 'center',
        width: size,
      }}
    >
      <span
        style={{
          flex: '0 0 80px',
          height: 80,
          position: 'relative',
          transform: `scale(${size / 80})`,
          transformOrigin: 'center',
          width: 80,
        }}
      >
        {children}
      </span>
    </span>
  );
}

export function BreatheLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Breathe" {...props}>
    {[-12, 12].map((left) => <PausableMotion key={left} paused={paused} animation={{ scale: [1, 1.9, 1] }} transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity }} style={{ ...dotStyle, left: `calc(50% + ${left}px)`, top: 36 }} />)}
  </Frame>;
}

export function ChaseLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Chase" {...props}>
    <PausableMotion paused={paused} animation={{ rotate: 360 }} transition={{ duration: 2, ease: 'linear', repeat: Infinity }} style={{ height: 80, left: 0, position: 'absolute', top: 0, width: 80 }}><Dot style={{ left: 36, top: 12 }} /></PausableMotion>
    <PausableMotion paused={paused} animation={{ rotate: [-45, 315] }} transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }} style={{ height: 80, left: 0, position: 'absolute', top: 0, width: 80 }}><Dot style={{ left: 36, top: 12 }} /></PausableMotion>
  </Frame>;
}

export function GravityLoader({ paused = false, ...props }: LoaderProps) {
  const animation = { scaleY: [1, 1, 0.7, 1, 1], y: [-28, 20, 0, 20, -28] };
  const transition = { duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity, times: [0, 0.4, 0.5, 0.6, 1] };
  return <Frame label="Gravity" {...props}>
    <PausableMotion paused={paused} animation={animation} transition={transition} style={{ ...dotStyle, left: 24, top: 36 }} />
    <PausableMotion paused={paused} animation={animation} transition={{ ...transition, delay: 0.45 }} style={{ ...dotStyle, right: 24, top: 36 }} />
  </Frame>;
}

export function HeartbeatLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Heartbeat" {...props}>
    {[-8, 8].map((left) => <PausableMotion key={left} paused={paused} animation={{ scale: [1, 1.5, 1, 1.5, 1, 1] }} transition={{ duration: 1.5, ease: 'easeOut', repeat: Infinity, times: [0, 0.1, 0.2, 0.3, 0.4, 1] }} style={{ ...dotStyle, left: `calc(50% + ${left}px)`, top: 36 }} />)}
  </Frame>;
}

export function JazzLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Jazz" {...props}>
    <PausableMotion paused={paused} animation={{ y: [12, -12, 12] }} transition={{ duration: 0.7, ease: 'easeInOut', repeat: Infinity }} style={{ ...dotStyle, left: 20, top: 36 }} />
    <PausableMotion paused={paused} animation={{ y: [-12, 12, -12] }} transition={{ duration: 0.9, ease: 'easeInOut', repeat: Infinity }} style={{ ...dotStyle, right: 20, top: 36 }} />
  </Frame>;
}

export function MagneticLoader({ paused = false, ...props }: LoaderProps) {
  const transition = { duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] as const, repeat: Infinity, times: [0, 0.3, 0.55, 0.75, 1] };
  return <Frame label="Magnetic" {...props}>
    <PausableMotion paused={paused} animation={{ x: [-18, -6, -22, -6, -18] }} transition={transition} style={{ ...dotStyle, left: 36, top: 36 }} />
    <PausableMotion paused={paused} animation={{ x: [18, 6, 22, 6, 18] }} transition={transition} style={{ ...dotStyle, left: 36, top: 36 }} />
  </Frame>;
}

export function MirrorLoader({ paused = false, ...props }: LoaderProps) {
  const animation = { x: [-20, 20, -20], y: [-15, 15, -15] };
  const transition = { duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity };
  return <Frame label="Mirror" {...props}>
    <PausableMotion paused={paused} animation={animation} transition={transition} style={{ ...dotStyle, left: 36, top: 36 }} />
    <PausableMotion paused={paused} animation={animation} transition={{ ...transition, delay: 0.2 }} style={{ ...dotStyle, left: 36, top: 36 }} />
  </Frame>;
}

export function OrbitLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Orbit" {...props}>
    <Dot style={{ left: 36, top: 36 }} />
    <PausableMotion paused={paused} animation={{ rotate: 360 }} transition={{ duration: 3, ease: 'linear', repeat: Infinity }} style={{ height: 80, left: 0, position: 'absolute', top: 0, width: 80 }}><Dot style={{ left: 36, top: 10 }} /></PausableMotion>
  </Frame>;
}

export function PendulumLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Pendulum" {...props}>
    <Dot style={{ left: 36, top: 36 }} />
    <PausableMotion paused={paused} animation={{ rotate: [-32, 32, -32] }} transition={{ duration: 1.6, ease: [0.37, 0, 0.63, 1], repeat: Infinity }} style={{ height: 38, left: 40, position: 'absolute', top: 8, transformOrigin: '0 0', width: 1 }}>
      <span style={{ backgroundColor: 'currentColor', display: 'block', height: 30, opacity: 0.45, width: 1 }} />
      <Dot style={{ left: -3.5, top: 28 }} />
    </PausableMotion>
  </Frame>;
}

export function RelayLoader({ paused = false, ...props }: LoaderProps) {
  const transition = { duration: 2, ease: 'easeInOut' as const, repeat: Infinity, times: [0, 0.35, 0.5, 0.85, 1] };
  return <Frame label="Relay" {...props}>
    <PausableMotion paused={paused} animation={{ scale: [1.5, 1.5, 0.5, 0.5, 1.5] }} transition={transition} style={{ ...dotStyle, left: 18, top: 36 }} />
    <PausableMotion paused={paused} animation={{ scale: [0.5, 0.5, 1.5, 1.5, 0.5] }} transition={transition} style={{ ...dotStyle, right: 18, top: 36 }} />
  </Frame>;
}

export function ShyLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Shy" {...props}>
    <PausableMotion paused={paused} animation={{ x: [0, 20, 0] }} transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity, times: [0, 0.8, 1] }} style={{ ...dotStyle, left: 10, top: 36 }} />
    <PausableMotion paused={paused} animation={{ x: [0, -20, 0] }} transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity, times: [0, 0.8, 1] }} style={{ ...dotStyle, right: 10, top: 36 }} />
  </Frame>;
}

export function SkipLoader({ paused = false, ...props }: LoaderProps) {
  const transition = { duration: 1.2, ease: 'easeInOut' as const, repeat: Infinity };
  return <Frame label="Skip" {...props}>
    <PausableMotion paused={paused} animation={{ scaleX: [1, 0.85, 1.15, 1, 1], scaleY: [1, 1.15, 0.85, 1, 1], y: [0, -22, 0, -6, 0] }} transition={{ ...transition, times: [0, 0.3, 0.5, 0.72, 1] }} style={{ ...dotStyle, left: 18, top: 36 }} />
    <PausableMotion paused={paused} animation={{ scaleX: [1, 0.85, 1.15, 1, 1], scaleY: [1, 1.15, 0.85, 1, 1], y: [0, -12, 0, -22, 0] }} transition={{ ...transition, delay: 0.18, times: [0, 0.28, 0.5, 0.75, 1] }} style={{ ...dotStyle, right: 18, top: 36 }} />
  </Frame>;
}

export function TelepathyLoader({ paused = false, ...props }: LoaderProps) {
  return <Frame label="Telepathy" {...props}>
    {[-20, 20].map((left) => <PausableMotion key={left} paused={paused} animation={{ scale: [1, 1.8, 1, 1] }} transition={{ duration: 2, repeat: Infinity, times: [0, 0.2, 0.4, 1] }} style={{ ...dotStyle, left: `calc(50% + ${left}px)`, top: 36 }} />)}
  </Frame>;
}

export function TugLoader({ paused = false, ...props }: LoaderProps) {
  const transition = { duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity, times: [0, 0.7, 0.85, 1] };
  return <Frame label="Tug" {...props}>
    <PausableMotion paused={paused} animation={{ scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1], x: [0, 14, -2, 0] }} transition={transition} style={{ ...dotStyle, left: 15, top: 36, transformOrigin: '0 50%' }} />
    <PausableMotion paused={paused} animation={{ scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1], x: [0, -14, 2, 0] }} transition={transition} style={{ ...dotStyle, right: 15, top: 36, transformOrigin: '100% 50%' }} />
  </Frame>;
}

export function WobbleLoader({ paused = false, ...props }: LoaderProps) {
  const transition = { duration: 1.6, ease: 'easeInOut' as const, repeat: Infinity };
  return <Frame label="Wobble" {...props}>
    <PausableMotion paused={paused} animation={{ x: [-14, -16, -12, -15, -13, -14], y: [0, -4, 3, -2, 4, 0] }} transition={transition} style={{ ...dotStyle, left: 36, top: 36 }} />
    <PausableMotion paused={paused} animation={{ x: [14, 12, 16, 13, 15, 14], y: [0, 4, -3, 2, -4, 0] }} transition={{ ...transition, delay: 0.2 }} style={{ ...dotStyle, left: 36, top: 36 }} />
  </Frame>;
}
import { PausableMotion } from '@/components/pausable-motion';

export default function Tug({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute left-[15px]"
        animation={{ x: [0, 14, -2, 0], scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.7, 0.85, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
        }}
        style={{ originX: 0 }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute right-[15px]"
        animation={{ x: [0, -14, 2, 0], scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.7, 0.85, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
        }}
        style={{ originX: 1 }}
      />
    </div>
  );
}

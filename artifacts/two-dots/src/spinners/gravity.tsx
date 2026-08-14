import { PausableMotion } from '@/components/pausable-motion';

export default function Gravity({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute left-[24px]"
        animation={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
        }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute right-[24px]"
        animation={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
          delay: 0.45,
        }}
      />
    </div>
  );
}

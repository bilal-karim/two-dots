import { PausableMotion } from '@/components/pausable-motion';

export default function Heartbeat({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-[8px]">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut' as const, repeat: Infinity }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

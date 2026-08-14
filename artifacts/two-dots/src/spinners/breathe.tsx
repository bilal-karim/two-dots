import { PausableMotion } from '@/components/pausable-motion';

export default function Breathe({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-4">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.9, 1] }}
        transition={{ duration: 4.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.9, 1] }}
        transition={{ duration: 4.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

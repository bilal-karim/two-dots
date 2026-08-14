import { PausableMotion } from '@/components/pausable-motion';

export default function Jazz({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-6">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ y: [12, -12, 12] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' as const }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ y: [-12, 12, -12] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const }}
      />
    </div>
  );
}

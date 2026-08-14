import { PausableMotion } from '@/components/pausable-motion';

export default function Mirror({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute"
        animation={{ x: [-20, 20, -20], y: [-15, 15, -15] }}
        transition={{ duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute"
        animation={{ x: [-20, 20, -20], y: [-15, 15, -15] }}
        transition={{ duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity, delay: 0.2 }}
      />
    </div>
  );
}

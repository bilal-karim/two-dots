import { PausableMotion } from '@/components/pausable-motion';

export default function Shy({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute left-[10px]"
        animation={{ x: [0, 20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute right-[10px]"
        animation={{ x: [0, -20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

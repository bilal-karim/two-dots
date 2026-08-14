import { PausableMotion } from '@/components/pausable-motion';

export default function Telepathy({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-10">
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
      <PausableMotion
        paused={paused}
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animation={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
    </div>
  );
}

import { PausableMotion } from '@/components/pausable-motion';

export default function Orbit({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <div className="w-[8px] h-[8px] rounded-full bg-foreground absolute" />
      <PausableMotion
        paused={paused}
        className="absolute w-full h-full flex items-start justify-center"
        animation={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[10px]" />
      </PausableMotion>
    </div>
  );
}

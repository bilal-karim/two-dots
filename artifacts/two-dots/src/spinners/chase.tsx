import { PausableMotion } from '@/components/pausable-motion';

export default function Chase({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <PausableMotion
        paused={paused}
        className="absolute w-full h-full flex items-start justify-center"
        animation={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[12px]" />
      </PausableMotion>
      <PausableMotion
        paused={paused}
        className="absolute w-full h-full flex items-start justify-center"
        animation={{ rotate: [-45, 315] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[12px]" />
      </PausableMotion>
    </div>
  );
}

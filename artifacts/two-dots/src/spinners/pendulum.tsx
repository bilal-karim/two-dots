import { PausableMotion } from '@/components/pausable-motion';

export default function Pendulum({ paused = false }: { paused?: boolean }) {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      {/* Anchor dot — fixed at center */}
      <div className="absolute w-[8px] h-[8px] rounded-full bg-foreground" />

      {/* Swinging dot — pivots from center top */}
      <PausableMotion
        paused={paused}
        className="absolute"
        style={{ top: '10%', left: '50%', transformOrigin: '0 0' }}
        animation={{ rotate: [32, -32, 32] }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: [0.37, 0, 0.63, 1],
        }}
      >
        <div className="relative" style={{ width: '2px', height: '30px', marginLeft: '-1px' }}>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[8px] h-[8px] rounded-full bg-foreground" />
        </div>
      </PausableMotion>
    </div>
  );
}

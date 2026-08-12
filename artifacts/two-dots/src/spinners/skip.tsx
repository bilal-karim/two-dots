import { motion } from 'framer-motion';

export default function Skip() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-5">
      {/* Dot A — big hop */}
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{
          y: [0, -22, 0, -6, 0],
          scaleX: [1, 0.85, 1.15, 1, 1],
          scaleY: [1, 1.15, 0.85, 1, 1],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          times: [0, 0.3, 0.5, 0.72, 1],
        }}
      />
      {/* Dot B — little hop, offset */}
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{
          y: [0, -12, 0, -22, 0],
          scaleX: [1, 0.85, 1.1, 0.85, 1],
          scaleY: [1, 1.15, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          times: [0, 0.28, 0.5, 0.75, 1],
          delay: 0.18,
        }}
      />
    </div>
  );
}

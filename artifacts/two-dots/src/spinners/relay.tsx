import { motion } from 'framer-motion';

export default function Relay() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-5">
      {/* Dot A — starts large, shrinks, stays small, grows back */}
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [1.5, 1.5, 0.5, 0.5, 1.5] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          times: [0, 0.35, 0.5, 0.85, 1],
        }}
      />
      {/* Dot B — starts small, grows, stays large, shrinks back */}
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [0.5, 0.5, 1.5, 1.5, 0.5] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          times: [0, 0.35, 0.5, 0.85, 1],
        }}
      />
    </div>
  );
}

import { motion } from 'framer-motion';

export default function Wobble() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{
          x: [-14, -16, -12, -15, -13, -14],
          y: [0, -4, 3, -2, 4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{
          x: [14, 12, 16, 13, 15, 14],
          y: [0, 4, -3, 2, -4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.2 }}
      />
    </div>
  );
}

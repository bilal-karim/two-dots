import { motion } from 'framer-motion';

export default function Magnetic() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ x: [-18, -6, -22, -6, -18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ x: [18, 6, 22, 6, 18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
    </div>
  );
}

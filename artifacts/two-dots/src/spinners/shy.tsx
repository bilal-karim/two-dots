import { motion } from 'framer-motion';

export default function Shy() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute left-[10px]"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute right-[10px]"
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

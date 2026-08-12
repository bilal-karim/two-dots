import { motion } from 'framer-motion';

export default function Breathe() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-4">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [1, 1.9, 1] }}
        transition={{ duration: 4.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [1, 1.9, 1] }}
        transition={{ duration: 4.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

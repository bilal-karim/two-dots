import { motion } from 'framer-motion';

export default function Mirror() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute"
        animate={{ x: [-20, 20, -20], y: [-15, 15, -15] }}
        transition={{ duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground absolute"
        animate={{ x: [-20, 20, -20], y: [-15, 15, -15] }}
        transition={{ duration: 2.5, ease: 'easeInOut' as const, repeat: Infinity, delay: 0.2 }}
      />
    </div>
  );
}

import { motion } from 'framer-motion';

export default function Jazz() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-6">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ y: [12, -12, 12] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' as const }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ y: [-12, 12, -12] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const }}
      />
    </div>
  );
}

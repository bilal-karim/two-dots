import { motion } from 'framer-motion';

export default function Heartbeat() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-[8px]">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut' as const, repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-foreground"
        animate={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut' as const, repeat: Infinity }}
      />
    </div>
  );
}

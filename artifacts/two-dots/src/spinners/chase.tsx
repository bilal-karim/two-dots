import { motion } from 'framer-motion';

export default function Chase() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[12px]" />
      </motion.div>
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: [-45, 315] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[12px]" />
      </motion.div>
    </div>
  );
}

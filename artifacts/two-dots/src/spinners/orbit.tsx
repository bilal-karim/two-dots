import { motion } from 'framer-motion';

export default function Orbit() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <div className="w-[8px] h-[8px] rounded-full bg-foreground absolute" />
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-foreground mt-[10px]" />
      </motion.div>
    </div>
  );
}

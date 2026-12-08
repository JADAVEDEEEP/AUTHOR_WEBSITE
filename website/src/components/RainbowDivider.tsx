import { motion } from "motion/react";

export function RainbowDivider() {
  return (
    <div className="w-full flex items-center justify-center gap-8 my-12">
      {/* Left line with vibrant gradient */}
      <motion.div 
        className="flex-1 relative"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="h-px bg-gradient-to-r from-transparent via-[--urasawa-lavender] to-[--urasawa-purple]" />
      </motion.div>
      
      {/* Center element - Animated colorful symbol */}
      <motion.div 
        className="relative flex items-center justify-center"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32">
          {/* Concentric squares - Vibrant colors */}
          <rect x="2" y="2" width="28" height="28" fill="none" stroke="#5AC9BE" strokeWidth="2" />
          <rect x="8" y="8" width="16" height="16" fill="none" stroke="#9B7FD3" strokeWidth="2" />
          <rect x="14" y="14" width="4" height="4" fill="#FF8B7A" />
        </svg>
      </motion.div>
      
      {/* Right line with vibrant gradient */}
      <motion.div 
        className="flex-1 relative"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="h-px bg-gradient-to-r from-[--urasawa-purple] via-[--urasawa-coral] to-transparent" />
      </motion.div>
    </div>
  );
}
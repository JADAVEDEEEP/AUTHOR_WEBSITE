import { motion } from "motion/react";

export function FloatingShapes() {
  return (
    <>
      {/* Enhanced Vibrant Color Gradients - Soft & Dark Mix */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Purple Gradient */}
        <motion.div
          className="absolute top-0 right-0 w-[500px] h-[500px] opacity-40"
          style={{
            background: "radial-gradient(circle at center, rgba(155, 127, 211, 0.9) 0%, rgba(107, 79, 160, 0.5) 50%, transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Vibrant Teal with Dark Accent */}
        <motion.div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-40"
          style={{
            background: "radial-gradient(circle at center, rgba(90, 201, 190, 0.9) 0%, rgba(31, 58, 58, 0.6) 50%, transparent 70%)",
            filter: "blur(80px)",
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Warm Coral/Pink Mix */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-35"
          style={{
            background: "radial-gradient(circle at center, rgba(255, 107, 157, 0.8) 0%, rgba(255, 139, 122, 0.5) 50%, transparent 70%)",
            filter: "blur(100px)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Golden Yellow with Orange */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] opacity-35"
          style={{
            background: "radial-gradient(circle at center, rgba(255, 209, 102, 0.9) 0%, rgba(217, 118, 56, 0.5) 50%, transparent 70%)",
            filter: "blur(90px)",
          }}
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 40, 0],
            y: [0, -40, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Deep Blue with Noir Accent */}
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] opacity-30"
          style={{
            background: "radial-gradient(circle at center, rgba(107, 159, 216, 0.8) 0%, rgba(44, 62, 80, 0.6) 50%, transparent 70%)",
            filter: "blur(85px)",
          }}
          animate={{
            scale: [1, 1.35, 1],
            x: [0, -30, 0],
            y: [0, 40, 0],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Fresh Green Mix */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-[380px] h-[380px] opacity-35"
          style={{
            background: "radial-gradient(circle at center, rgba(127, 217, 154, 0.8) 0%, rgba(58, 125, 68, 0.5) 50%, transparent 70%)",
            filter: "blur(75px)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 35, 0],
            y: [0, -25, 0],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Enhanced Colorful Speed Lines - Rainbow Effect */}
      <div className="fixed top-0 left-0 right-0 h-32 pointer-events-none overflow-hidden z-0 opacity-25">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`speed-top-${i}`}
            className="absolute top-0 w-px"
            style={{
              left: `${i * 5}%`,
              height: `${40 + Math.random() * 70}px`,
              transform: `rotate(${5 + i * 2}deg)`,
              background: [
                'linear-gradient(to bottom, rgba(155, 127, 211, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(90, 201, 190, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(255, 139, 122, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(255, 209, 102, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(107, 159, 216, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(255, 107, 157, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(127, 217, 154, 0.8), transparent)',
                'linear-gradient(to bottom, rgba(196, 30, 58, 0.7), transparent)',
              ][i % 8],
            }}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              scaleY: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Halftone Dots - Manga Print Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(10, 10, 8, 0.8) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      {/* Tension Lines - Psychological Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`tension-${i}`}
            className="absolute left-0 right-0 h-px bg-[--urasawa-red]"
            style={{
              top: `${20 + i * 15}%`,
              opacity: 0.05,
            }}
            animate={{
              scaleX: [0.8, 1, 0.8],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Panel Grid Lines - Subtle */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-5">
        {/* Vertical lines */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`v-line-${i}`}
            className="absolute top-0 bottom-0 w-px bg-[--urasawa-black]"
            style={{
              left: `${25 * (i + 1)}%`,
            }}
          />
        ))}
        {/* Horizontal lines */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`h-line-${i}`}
            className="absolute left-0 right-0 h-px bg-[--urasawa-black]"
            style={{
              top: `${25 * (i + 1)}%`,
            }}
          />
        ))}
      </div>

      {/* Focus Circles - Character Emphasis */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`focus-${i}`}
          className="fixed pointer-events-none z-0"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
            width: "200px",
            height: "200px",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0, 0.03, 0],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div 
            className="w-full h-full border-2 border-[--urasawa-black] rounded-full"
            style={{
              opacity: 0.1,
            }}
          />
        </motion.div>
      ))}

      {/* Cinematic Corner Frames */}
      <div className="fixed top-0 left-0 w-24 h-24 pointer-events-none z-0 opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          <line x1="0" y1="0" x2="100" y2="0" stroke="#0A0A08" strokeWidth="3" />
          <line x1="0" y1="0" x2="0" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="0" y1="20" x2="20" y2="20" stroke="#0A0A08" strokeWidth="2" />
          <line x1="20" y1="0" x2="20" y2="20" stroke="#0A0A08" strokeWidth="2" />
        </svg>
      </div>

      <div className="fixed top-0 right-0 w-24 h-24 pointer-events-none z-0 opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          <line x1="0" y1="0" x2="100" y2="0" stroke="#0A0A08" strokeWidth="3" />
          <line x1="100" y1="0" x2="100" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="80" y1="20" x2="100" y2="20" stroke="#0A0A08" strokeWidth="2" />
          <line x1="80" y1="0" x2="80" y2="20" stroke="#0A0A08" strokeWidth="2" />
        </svg>
      </div>

      <div className="fixed bottom-0 left-0 w-24 h-24 pointer-events-none z-0 opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          <line x1="0" y1="100" x2="100" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="0" y1="0" x2="0" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="0" y1="80" x2="20" y2="80" stroke="#0A0A08" strokeWidth="2" />
          <line x1="20" y1="80" x2="20" y2="100" stroke="#0A0A08" strokeWidth="2" />
        </svg>
      </div>

      <div className="fixed bottom-0 right-0 w-24 h-24 pointer-events-none z-0 opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 100 100">
          <line x1="0" y1="100" x2="100" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="100" y1="0" x2="100" y2="100" stroke="#0A0A08" strokeWidth="3" />
          <line x1="80" y1="80" x2="100" y2="80" stroke="#0A0A08" strokeWidth="2" />
          <line x1="80" y1="80" x2="80" y2="100" stroke="#0A0A08" strokeWidth="2" />
        </svg>
      </div>

      {/* Subtle Vignette Effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          boxShadow: "inset 0 0 200px rgba(10, 10, 8, 0.15)",
        }}
      />
    </>
  );
}
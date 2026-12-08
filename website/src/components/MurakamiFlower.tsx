import { motion } from "motion/react";

interface MurakamiFlowerProps {
  size?: number;
  color?: string;
  delay?: number;
}

export function MurakamiFlower({ size = 100, color = "#FF1493", delay = 0 }: MurakamiFlowerProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      initial={{ rotate: 0, scale: 0 }}
      animate={{ rotate: 360, scale: 1 }}
      transition={{ 
        duration: 2, 
        delay,
        rotate: { repeat: Infinity, duration: 20, ease: "linear" }
      }}
    >
      {/* Petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="50"
          rx="15"
          ry="25"
          fill={color}
          transform={`rotate(${angle} 50 50) translate(0 -20)`}
          opacity="0.9"
        />
      ))}
      
      {/* Center circle */}
      <circle cx="50" cy="50" r="18" fill="#FFD700" />
      
      {/* Smiley face */}
      <circle cx="44" cy="46" r="3" fill="#111" />
      <circle cx="56" cy="46" r="3" fill="#111" />
      <path
        d="M 42 54 Q 50 58 58 54"
        stroke="#111"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

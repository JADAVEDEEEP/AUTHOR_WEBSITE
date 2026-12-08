import { motion } from "motion/react";

export function SideAnimations() {
  return (
    <>
      {/* LEFT SIDE - Colorful Geometric Shapes */}
      <div className="fixed left-0 top-0 bottom-0 w-32 pointer-events-none z-50 hidden lg:block">
        {/* Floating Colored Circles */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`left-circle-${i}`}
            className="absolute"
            style={{
              top: `${20 + i * 25}%`,
              left: "20px",
            }}
            initial={{ opacity: 0, x: -50 }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
              x: [0, 15, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          >
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle
                cx="30"
                cy="30"
                r="25"
                fill="none"
                stroke={
                  [
                    "#9B7FD3", // Purple
                    "#5AC9BE", // Teal
                    "#FF8B7A", // Coral
                    "#FFD166", // Yellow
                  ][i % 4]
                }
                strokeWidth="3"
              />
              <circle
                cx="30"
                cy="30"
                r="15"
                fill={
                  [
                    "rgba(155, 127, 211, 0.2)",
                    "rgba(90, 201, 190, 0.2)",
                    "rgba(255, 139, 122, 0.2)",
                    "rgba(255, 209, 102, 0.2)",
                  ][i % 4]
                }
              />
              <circle
                cx="30"
                cy="30"
                r="5"
                fill={
                  [
                    "#9B7FD3",
                    "#5AC9BE",
                    "#FF8B7A",
                    "#FFD166",
                  ][i % 4]
                }
              />
            </svg>
          </motion.div>
        ))}

        {/* Animated Lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`left-line-${i}`}
            className="absolute h-1"
            style={{
              top: `${15 + i * 30}%`,
              left: "10px",
              width: "80px",
              background: `linear-gradient(to right, ${
                [
                  "rgba(155, 127, 211, 0.8)",
                  "rgba(90, 201, 190, 0.8)",
                  "rgba(255, 139, 122, 0.8)",
                ][i % 3]
              }, transparent)`,
            }}
            animate={{
              scaleX: [0.5, 1, 0.5],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Manga Panel Brackets */}
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={`left-bracket-${i}`}
            className="absolute"
            style={{
              top: `${30 + i * 40}%`,
              left: "15px",
            }}
            animate={{
              opacity: [0.4, 0.9, 0.4],
              x: [0, 8, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg width="40" height="80" viewBox="0 0 40 80">
              <path
                d="M 35 0 L 5 0 L 5 80 L 35 80"
                fill="none"
                stroke={i === 0 ? "#9B7FD3" : "#5AC9BE"}
                strokeWidth="3"
              />
              <line
                x1="5"
                y1="20"
                x2="20"
                y2="20"
                stroke={i === 0 ? "#9B7FD3" : "#5AC9BE"}
                strokeWidth="2"
              />
              <line
                x1="5"
                y1="60"
                x2="20"
                y2="60"
                stroke={i === 0 ? "#9B7FD3" : "#5AC9BE"}
                strokeWidth="2"
              />
            </svg>
          </motion.div>
        ))}

        {/* Speed Lines Effect */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`left-speed-${i}`}
              className="h-px my-3"
              style={{
                width: `${30 + Math.random() * 40}px`,
                marginLeft: "10px",
                background: `linear-gradient(to right, ${
                  [
                    "rgba(155, 127, 211, 0.6)",
                    "rgba(90, 201, 190, 0.6)",
                    "rgba(255, 139, 122, 0.6)",
                    "rgba(255, 209, 102, 0.6)",
                  ][i % 4]
                }, transparent)`,
              }}
              animate={{
                scaleX: [0, 1, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>

      {/* RIGHT SIDE - Colorful Geometric Shapes */}
      <div className="fixed right-0 top-0 bottom-0 w-32 pointer-events-none z-50 hidden lg:block">
        {/* Floating Colored Rectangles */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`right-rect-${i}`}
            className="absolute"
            style={{
              top: `${25 + i * 22}%`,
              right: "20px",
            }}
            initial={{ opacity: 0, x: 50 }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
              x: [0, -15, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          >
            <svg width="60" height="60" viewBox="0 0 60 60">
              <rect
                x="5"
                y="5"
                width="50"
                height="50"
                fill="none"
                stroke={
                  [
                    "#FF6B9D", // Pink
                    "#6B9FD8", // Blue
                    "#7FD99A", // Green
                    "#FFD166", // Yellow
                  ][i % 4]
                }
                strokeWidth="3"
              />
              <rect
                x="15"
                y="15"
                width="30"
                height="30"
                fill={
                  [
                    "rgba(255, 107, 157, 0.2)",
                    "rgba(107, 159, 216, 0.2)",
                    "rgba(127, 217, 154, 0.2)",
                    "rgba(255, 209, 102, 0.2)",
                  ][i % 4]
                }
              />
              <rect
                x="25"
                y="25"
                width="10"
                height="10"
                fill={
                  [
                    "#FF6B9D",
                    "#6B9FD8",
                    "#7FD99A",
                    "#FFD166",
                  ][i % 4]
                }
              />
            </svg>
          </motion.div>
        ))}

        {/* Animated Lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`right-line-${i}`}
            className="absolute h-1"
            style={{
              top: `${20 + i * 30}%`,
              right: "10px",
              width: "80px",
              background: `linear-gradient(to left, ${
                [
                  "rgba(255, 107, 157, 0.8)",
                  "rgba(107, 159, 216, 0.8)",
                  "rgba(127, 217, 154, 0.8)",
                ][i % 3]
              }, transparent)`,
            }}
            animate={{
              scaleX: [0.5, 1, 0.5],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3.5 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}

        {/* Manga Panel Brackets */}
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={`right-bracket-${i}`}
            className="absolute"
            style={{
              top: `${35 + i * 35}%`,
              right: "15px",
            }}
            animate={{
              opacity: [0.4, 0.9, 0.4],
              x: [0, -8, 0],
            }}
            transition={{
              duration: 4.5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg width="40" height="80" viewBox="0 0 40 80">
              <path
                d="M 5 0 L 35 0 L 35 80 L 5 80"
                fill="none"
                stroke={i === 0 ? "#FF6B9D" : "#6B9FD8"}
                strokeWidth="3"
              />
              <line
                x1="35"
                y1="20"
                x2="20"
                y2="20"
                stroke={i === 0 ? "#FF6B9D" : "#6B9FD8"}
                strokeWidth="2"
              />
              <line
                x1="35"
                y1="60"
                x2="20"
                y2="60"
                stroke={i === 0 ? "#FF6B9D" : "#6B9FD8"}
                strokeWidth="2"
              />
            </svg>
          </motion.div>
        ))}

        {/* Triangular Shapes */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`right-triangle-${i}`}
            className="absolute"
            style={{
              top: `${10 + i * 35}%`,
              right: "25px",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <polygon
                points="20,5 35,35 5,35"
                fill="none"
                stroke={
                  [
                    "#FF6B9D",
                    "#7FD99A",
                    "#FFD166",
                  ][i % 3]
                }
                strokeWidth="2"
              />
              <polygon
                points="20,15 27,28 13,28"
                fill={
                  [
                    "rgba(255, 107, 157, 0.3)",
                    "rgba(127, 217, 154, 0.3)",
                    "rgba(255, 209, 102, 0.3)",
                  ][i % 3]
                }
              />
            </svg>
          </motion.div>
        ))}

        {/* Speed Lines Effect */}
        <div className="absolute top-1/3 left-0 w-full overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`right-speed-${i}`}
              className="h-px my-3"
              style={{
                width: `${30 + Math.random() * 40}px`,
                marginRight: "10px",
                float: "right",
                background: `linear-gradient(to left, ${
                  [
                    "rgba(255, 107, 157, 0.6)",
                    "rgba(107, 159, 216, 0.6)",
                    "rgba(127, 217, 154, 0.6)",
                    "rgba(255, 209, 102, 0.6)",
                  ][i % 4]
                }, transparent)`,
              }}
              animate={{
                scaleX: [0, 1, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.25,
              }}
            />
          ))}
        </div>

        {/* Halftone Pattern */}
        <motion.div
          className="absolute top-1/4 right-8"
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg width="50" height="50" viewBox="0 0 50 50">
            {[...Array(25)].map((_, i) => (
              <circle
                key={i}
                cx={(i % 5) * 10 + 5}
                cy={Math.floor(i / 5) * 10 + 5}
                r="2"
                fill="#9B7FD3"
                opacity={0.4 + Math.random() * 0.3}
              />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* BOTTOM - Colorful Progress/Timeline Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-2 pointer-events-none z-50">
        <motion.div
          className="h-full"
          style={{
            background: "linear-gradient(to right, #9B7FD3, #5AC9BE, #FF8B7A, #FFD166, #FF6B9D, #6B9FD8, #7FD99A)",
          }}
          animate={{
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* TOP - Colorful Accent Strip */}
      <div className="fixed top-0 left-0 right-0 h-1 pointer-events-none z-50">
        <motion.div
          className="h-full"
          style={{
            background: "linear-gradient(to right, #FF6B9D, #9B7FD3, #5AC9BE, #7FD99A, #FFD166, #FF8B7A)",
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </>
  );
}
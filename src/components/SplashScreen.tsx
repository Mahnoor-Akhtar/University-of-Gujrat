import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay, duration: 1.2, ease: "easeInOut" as const },
      opacity: { delay, duration: 0.2 },
    },
  }),
};

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [phase, setPhase] = useState<"draw" | "fill" | "text" | "exit">("draw");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("fill"), 1400);
    const t2 = setTimeout(() => setPhase("text"), 2000);
    const t3 = setTimeout(() => setPhase("exit"), 3200);
    const t4 = setTimeout(() => onComplete(), 3800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          key="splash"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ background: "hsl(var(--navy-dark))" }}
        >
          {/* Subtle grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.025 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--primary-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary-foreground)) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Ambient glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
            className="absolute w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--orange) / 0.3), transparent 70%)",
              filter: "blur(60px)",
            }}
          />

          <div className="relative flex flex-col items-center">
            {/* Calligraphy UOG SVG */}
            <motion.svg
              viewBox="0 0 360 120"
              className="w-64 md:w-96 mb-8"
              initial="hidden"
              animate="visible"
            >
              {/* U */}
              <motion.path
                d="M30 20 L30 75 Q30 100 55 100 Q80 100 80 75 L80 20"
                fill="none"
                stroke="hsl(var(--primary-foreground))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={draw}
                custom={0}
              />
              {/* Fill for U */}
              <motion.path
                d="M30 20 L30 75 Q30 100 55 100 Q80 100 80 75 L80 20"
                fill="none"
                stroke="hsl(var(--orange))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0 }}
                animate={phase === "fill" || phase === "text" ? { opacity: 1 } : {}}
                transition={{ duration: 0.5 }}
              />

              {/* O */}
              <motion.ellipse
                cx="165"
                cy="60"
                rx="45"
                ry="42"
                fill="none"
                stroke="hsl(var(--primary-foreground))"
                strokeWidth="5"
                strokeLinecap="round"
                variants={draw}
                custom={0.3}
              />
              {/* Fill for O */}
              <motion.ellipse
                cx="165"
                cy="60"
                rx="45"
                ry="42"
                fill="none"
                stroke="hsl(var(--orange))"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={phase === "fill" || phase === "text" ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
              />

              {/* G */}
              <motion.path
                d="M330 35 Q330 18 300 18 Q255 18 255 60 Q255 102 300 102 Q330 102 330 85 L330 60 L295 60"
                fill="none"
                stroke="hsl(var(--primary-foreground))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={draw}
                custom={0.6}
              />
              {/* Fill for G */}
              <motion.path
                d="M330 35 Q330 18 300 18 Q255 18 255 60 Q255 102 300 102 Q330 102 330 85 L330 60 L295 60"
                fill="none"
                stroke="hsl(var(--orange))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0 }}
                animate={phase === "fill" || phase === "text" ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </motion.svg>

            {/* Text section — "University of Gujrat" */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={phase === "text" ? { opacity: 1 } : {}}
              className="flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                animate={
                  phase === "text"
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : {}
                }
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-2xl md:text-4xl font-display font-black text-primary-foreground tracking-wide"
              >
                {"University of Gujrat".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={phase === "text" ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      delay: i * 0.04,
                      type: "spring",
                      stiffness: 120,
                      damping: 12,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.p>

              {/* Drawn underline */}
              <motion.svg viewBox="0 0 200 6" className="w-40 md:w-48 mt-5">
                <motion.line
                  x1="0"
                  y1="3"
                  x2="200"
                  y2="3"
                  stroke="hsl(var(--orange))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  variants={draw}
                  custom={0.7}
                  initial="hidden"
                  animate={phase === "text" ? "visible" : "hidden"}
                />
              </motion.svg>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={phase === "text" ? { opacity: 0.3, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="text-[10px] md:text-xs tracking-[0.15em] text-primary-foreground uppercase font-body mt-4"
              >
                Where Knowledge Transforms Lives
              </motion.p>
            </motion.div>

            {/* Loading indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={phase === "text" ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="mt-10"
            >
              <motion.svg viewBox="0 0 60 8" className="w-16">
                <motion.line
                  x1="0"
                  y1="4"
                  x2="60"
                  y2="4"
                  stroke="hsl(var(--orange) / 0.5)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="4 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: [0, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
              </motion.svg>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;

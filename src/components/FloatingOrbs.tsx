import { motion } from "framer-motion";
import { useMemo } from "react";

const orbs = [
  { size: 280, x: "5%", y: "10%", delay: 0, duration: 14, color: "#f97316" },
  { size: 200, x: "85%", y: "5%", delay: 2, duration: 16, color: "#fb923c" },
  { size: 300, x: "70%", y: "55%", delay: 1, duration: 18, color: "#f97316" },
  { size: 150, x: "10%", y: "70%", delay: 4, duration: 10, color: "#fb923c" },
  { size: 250, x: "50%", y: "25%", delay: 3, duration: 13, color: "#f97316" },
  { size: 180, x: "90%", y: "80%", delay: 1.5, duration: 12, color: "#fb923c" },
  { size: 220, x: "30%", y: "85%", delay: 5, duration: 15, color: "#f97316" },
  { size: 160, x: "60%", y: "3%", delay: 3.5, duration: 11, color: "#fb923c" },
];

const generateBubbles = () =>
  Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: 6 + Math.random() * 12,
    left: `${Math.random() * 100}%`,
    duration: 12 + Math.random() * 10,
    delay: Math.random() * 10,
    swayAmount: 20 + Math.random() * 40,
  }));

const FloatingOrbs = () => {
  const bubbles = useMemo(generateBubbles, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          animate={{
            y: [0, -24, 16, -10, 0],
            x: [0, 12, -8, 14, 0],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            opacity: 0.18 + Math.random() * 0.07,
            filter: "blur(40px)",
          }}
        />
      ))}

      {/* Rising bubbles */}
      {bubbles.map((b) => (
        <motion.div
          key={`bubble-${b.id}`}
          animate={{
            y: [0, -(typeof window !== "undefined" ? window.innerHeight + 40 : 1000)],
            x: [0, b.swayAmount, -b.swayAmount, b.swayAmount * 0.5, 0],
          }}
          transition={{
            y: { duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" },
            x: { duration: b.duration * 0.8, delay: b.delay, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{
            position: "absolute",
            left: b.left,
            bottom: -20,
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            background: "rgba(249, 115, 22, 0.019)",
            border: "1px solid rgba(249, 115, 22, 0.096)",
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;

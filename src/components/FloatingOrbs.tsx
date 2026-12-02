import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

// Soft orange glows and rising bubbles, now living behind the dark hero.
const orbs = [
  { size: 320, x: "-6%", y: "8%", delay: 0, duration: 14, color: "#FF5A1F", o: 0.16 },
  { size: 220, x: "38%", y: "-10%", delay: 2, duration: 16, color: "#FF7A45", o: 0.12 },
  { size: 260, x: "18%", y: "62%", delay: 1, duration: 18, color: "#FF5A1F", o: 0.12 },
  { size: 180, x: "88%", y: "-4%", delay: 4, duration: 12, color: "#FF7A45", o: 0.14 },
  { size: 240, x: "58%", y: "70%", delay: 3, duration: 15, color: "#FF5A1F", o: 0.1 },
];

const makeBubbles = () =>
  Array.from({ length: 16 }, (_, i) => ({
    id: i,
    size: 6 + Math.random() * 12,
    left: `${Math.random() * 100}%`,
    duration: 12 + Math.random() * 10,
    delay: Math.random() * 10,
    sway: 20 + Math.random() * 40,
  }));

const FloatingOrbs = () => {
  const bubbles = useMemo(makeBubbles, []);
  const reduce = useReducedMotion();

  return (
    <div className="orbs" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          animate={reduce ? undefined : { y: [0, -24, 16, -10, 0], x: [0, 12, -8, 14, 0] }}
          transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: "easeInOut" }}
          style={{ left: orb.x, top: orb.y, width: orb.size, height: orb.size, background: orb.color, opacity: orb.o, filter: "blur(60px)" }}
        />
      ))}
      {!reduce &&
        bubbles.map((b) => (
          <motion.div
            key={`bubble-${b.id}`}
            animate={{ y: [0, -900], x: [0, b.sway, -b.sway, b.sway * 0.5, 0] }}
            transition={{
              y: { duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" },
              x: { duration: b.duration * 0.8, delay: b.delay, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ left: b.left, bottom: -20, top: "auto", width: b.size, height: b.size, border: "1px solid rgba(255,90,31,.35)", background: "rgba(255,90,31,.05)" }}
          />
        ))}
    </div>
  );
};

export default FloatingOrbs;

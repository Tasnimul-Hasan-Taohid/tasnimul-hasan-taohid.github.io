import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** A tiny PikoBot: two OLED eyes that follow the cursor, blink, and say things. */
const PikoFace = ({ messages = [], className = "" }: { messages?: string[]; className?: string }) => {
  const screen = useRef<HTMLDivElement>(null);
  const pupils = useRef<HTMLSpanElement[]>([]);
  const [msg, setMsg] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const set = (x: number, y: number) => pupils.current.forEach((p) => {
      p.style.setProperty("--px", `${x}px`);
      p.style.setProperty("--py", `${y}px`);
    });
    const look = (e: PointerEvent) => {
      const r = screen.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 420);
      const max = r.width * 0.13;
      set((dx / d) * max * k, (dy / d) * max * 0.8 * k);
    };
    window.addEventListener("pointermove", look, { passive: true });

    // touch screens have no cursor: glance around on their own
    let glance: number | undefined;
    if (!window.matchMedia("(hover: hover)").matches) {
      const spots = [[0, 0], [-1, 0], [1, -0.5], [0, 0.6], [1, 0]];
      let i = 0;
      glance = window.setInterval(() => {
        const w = (screen.current?.offsetWidth ?? 100) * 0.13;
        const [sx, sy] = spots[i++ % spots.length];
        set(sx * w, sy * w);
      }, 1500);
    }

    let t: number;
    const blink = () => {
      pupils.current.forEach((p) => p.style.setProperty("--blink", "0.08"));
      window.setTimeout(() => pupils.current.forEach((p) => p.style.setProperty("--blink", "1")), 130);
      t = window.setTimeout(blink, 2200 + Math.random() * 3200);
    };
    t = window.setTimeout(blink, 1600);
    return () => { window.removeEventListener("pointermove", look); clearTimeout(t); clearInterval(glance); };
  }, []);

  useEffect(() => {
    if (messages.length < 2) return;
    const id = window.setInterval(() => setMsg((m) => (m + 1) % messages.length), 2600);
    return () => clearInterval(id);
  }, [messages.length]);

  return (
    <div className={`piko ${className}`} aria-hidden="true">
      <div className="piko__screen" ref={screen}>
        {[0, 1].map((i) => (
          <span className="piko__eye" key={i}>
            <span className="piko__pupil" ref={(el) => { if (el) pupils.current[i] = el; }} />
          </span>
        ))}
      </div>
      {messages.length > 0 && (
        <AnimatePresence mode="wait">
          <motion.span
            key={msg}
            className="piko__bubble"
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {messages[msg]}
          </motion.span>
        </AnimatePresence>
      )}
    </div>
  );
};

export default PikoFace;

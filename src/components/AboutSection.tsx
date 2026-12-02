import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import { MapPin, GraduationCap, Cpu } from "lucide-react";
import Reveal from "./Reveal";
import { stats } from "@/data/content";

const cards = [
  { icon: MapPin, title: "Based In", text: "Dhaka, Bangladesh. Originally from Rajshahi. Completed an Erasmus+ exchange semester at UCAM, Murcia, Spain.", c: "var(--orange)" },
  { icon: GraduationCap, title: "Education", text: "Bachelor in Innovation & Entrepreneurship at Daffodil International University. CGPA 3.82. HSC Science, GPA 4.94", c: "var(--frost)" },
  { icon: Cpu, title: "Passion", text: "Deep interest in robotics, sustainable tech and building products for social impact.", c: "var(--sage)" },
];

const Counter = ({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <div className="stat__num" ref={ref}>
      {prefix}{n}<em>{suffix}</em>
    </div>
  );
};

const AboutSection = () => (
  <section id="about" className="section" aria-labelledby="aboutTitle">
    <div className="wrap">
      <div className="story">
        <Reveal className="story__text">
          <p className="kicker" style={{ marginTop: 0 }}>ABOUT</p>
          <h2 className="display h2" id="aboutTitle">
            from rural bangladesh to the <span className="accent">global stage.</span>
          </h2>
          <p>
            A <strong>21-year-old entrepreneur</strong> who started his startup journey at 18. He is now <strong>CEO &amp; Co-founder of Xenon Industries</strong>, building desk gadgets like the award-winning PikoBot out of the DIU FabLab, where he is also Vice President of the FabLab DIU Students' Forum. Before that he founded Bortoni, a sustainable innovation startup he ran from 2023 to 2025. Tasnimul is on a mission to build scalable products that create lasting change.
          </p>
        </Reveal>

        <div className="facts">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="fact"
              style={{ ["--c" as string]: card.c }}
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: -8, rotate: -0.6 }}
            >
              <motion.div className="fact__icon" whileHover={{ rotate: 12, scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
                <card.icon size={24} />
              </motion.div>
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Reveal className="stats" style={{ marginTop: "clamp(64px, 8vw, 120px)" }}>
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
            <p>{s.label}</p>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);

export default AboutSection;

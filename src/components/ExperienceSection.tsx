import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import { timeline } from "@/data/content";

const filters = [
  { id: "all", label: "Everything" },
  { id: "work", label: "Work" },
  { id: "edu", label: "Education" },
] as const;

const ExperienceSection = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const items = timeline.filter((t) => filter === "all" || t.type === filter);

  return (
    <section id="experience" className="section on-ink" aria-labelledby="xpTitle">
      <div className="wrap xp">
        <Reveal className="xp__side">
          <p className="kicker">EXPERIENCE &amp; EDUCATION</p>
          <h2 className="display h2" id="xpTitle">
            the <span className="accent">journey</span> so far.
          </h2>
          <div className="seg" role="group" aria-label="Filter the timeline">
            {filters.map((f) => (
              <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <ol className="timeline" ref={listRef}>
          <motion.span className="timeline__line" style={{ ["--fill" as string]: fill }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} />
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, i) => (
              <motion.li
                layout
                key={item.title}
                className={`tl ${item.type === "edu" ? "tl--edu" : ""}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30, transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <motion.div className="tl__card" whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <div className="tl__top">
                    <span className="tl__type">
                      {item.type === "work" ? <Briefcase size={14} /> : <GraduationCap size={14} />}
                      {item.type === "work" ? "Work" : "Education"}
                    </span>
                    <span className="tl__when">{item.period}</span>
                  </div>
                  <h3 className="h3">{item.title}</h3>
                  <p className="tl__org">{item.org}</p>
                  <p className="tl__desc">{item.desc}</p>
                </motion.div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  { type: "work", title: "Founder & CEO", org: "Bortoni", period: "Jan 2024 – Present", desc: "Pioneering sustainable innovation. Leading product development, business strategy, and global competition entries." },
  { type: "work", title: "Energy Innovation Fellow", org: "PRAAN – Participatory Research & Action Network", period: "Jun – Oct 2024", desc: "Fellowship focused on energy innovation and sustainable solutions in Bangladesh." },
  { type: "work", title: "Chief Technology Officer", org: "Xenon Industries", period: "Feb – May 2024", desc: "Led technology strategy and product development for the team." },
  { type: "edu", title: "Erasmus+ Exchange", org: "UCAM, Murcia, Spain", period: "2025", desc: "International exchange program expanding global perspective and network." },
  { type: "edu", title: "Bachelor in Innovation & Entrepreneurship", org: "Daffodil International University", period: "2024 – 2027", desc: "GPA 3.82. Active in research, competitions, and entrepreneurial projects." },
  { type: "edu", title: "HSC in Science", org: "Shahid AHM Kamaruzzaman Govt College", period: "2022 – 2023", desc: "GPA 4.94" },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Experience & Education</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            The <span className="text-gradient">journey</span> so far.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-14" />
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-5 top-0 bottom-0 w-px bg-border"
          />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                className="relative pl-14"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ type: "spring", delay: 0.3 + i * 0.12, stiffness: 300 }}
                  className="absolute left-3 top-1.5 w-5 h-5 rounded-full border-2 border-primary bg-background flex items-center justify-center"
                >
                  {item.type === "work" ? (
                    <Briefcase size={10} className="text-primary" />
                  ) : (
                    <GraduationCap size={10} className="text-primary" />
                  )}
                </motion.div>

                <motion.div
                  whileHover={{ x: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card p-5 cursor-default"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                    <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{item.org}</p>
                  <p className="text-sm text-muted-foreground/70">{item.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

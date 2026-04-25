import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award, Globe, Zap, Leaf, Rocket } from "lucide-react";

const awards = [
  { icon: Trophy, title: "Prothom Alo Inspiring 10", sub: "Gold Medalist · Agritech" },
  { icon: Leaf, title: "UNEP Environmental Impact Award", sub: "United Nations Environment Programme" },
  { icon: Award, title: "Hult Prize Champion", sub: "DIU 2025" },
  { icon: Globe, title: "Startup World Cup", sub: "6th in Bangladesh · Global Top 10" },
  { icon: Rocket, title: "EWC Top 250 Globally", sub: "Out of 23,000+ startups worldwide" },
  { icon: Zap, title: "SIMcubator Grant Winner", sub: "2025 · Boot-camp Winner" },
  { icon: Zap, title: "Energy Innovation Challenge", sub: "Champion · PRAAN" },
  { icon: Award, title: "Natecon Champion", sub: "Startup Catalyst · East West University" },
  { icon: Award, title: "BCSIR Science Fair", sub: "Second Runner-up · National Level" },
  { icon: Trophy, title: "Bangabandhu Creative Talent Hunt", sub: "Champion" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

const AwardsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="awards" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Awards & Recognition</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            Proven on the <span className="text-gradient">world stage</span>.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-14" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {awards.map((award, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -6, scale: 1.02, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass-card p-5 group cursor-default"
            >
              <motion.div whileHover={{ rotate: 15, scale: 1.3 }} transition={{ type: "spring", stiffness: 300 }}>
                <award.icon className="text-primary mb-3" size={28} />
              </motion.div>
              <h3 className="font-heading font-semibold text-sm mb-1 text-foreground">{award.title}</h3>
              <p className="text-xs text-muted-foreground">{award.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          + 35 more national and international achievements
        </motion.p>
      </div>
    </section>
  );
};

export default AwardsSection;

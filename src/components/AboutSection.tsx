import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, GraduationCap, Cpu } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: 0.2 + i * 0.15, ease: "easeOut" },
  }),
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    { icon: MapPin, title: "Based In", text: "Currently on Erasmus+ exchange at UCAM, Murcia, Spain. Originally from Rajshahi, Bangladesh." },
    { icon: GraduationCap, title: "Education", text: "Bachelor in Innovation & Entrepreneurship at Daffodil International University. CGPA 3.82. HSC Science, GPA 4.94" },
    { icon: Cpu, title: "Passion", text: "Deep interest in robotics, sustainable tech and building products for social impact." },
  ];

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">About</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            From rural Bangladesh
            <br />
            to the <span className="text-gradient">global stage</span>.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -8, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass-card p-6 cursor-default"
            >
              <motion.div whileHover={{ rotate: 12, scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <card.icon className="text-primary mb-4" size={24} />
              </motion.div>
              <h3 className="font-heading font-semibold mb-2 text-foreground">{card.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-foreground text-base leading-relaxed mt-10 max-w-3xl"
        >
          A 21-year-old entrepreneur who started his startup journey at 18, now leading Bortoni a sustainable innovation company while competing on international stages. With 35+ national and international achievements, Tasnimul is on a mission to build scalable solutions that create lasting change.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroPhoto from "@/assets/tasnimul-hero.webp";
import PikoFace from "./PikoFace";
import FloatingOrbs from "./FloatingOrbs";

const lines = [
  { text: "Md Tasnimul", accentFrom: 99 },
  { text: "Hasan Taohid", accentFrom: 6 },
];

const HeroSection = () => (
  <section className="hero" id="top" aria-labelledby="heroTitle">
    <FloatingOrbs />
    <div className="wrap">
      <motion.p className="kicker" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
        FOUNDER · INNOVATOR · BUILDER
      </motion.p>

      <div className="hero__grid">
        <div>
        <h1 className="display hero__title" id="heroTitle" aria-label="Md Tasnimul Hasan Taohid">
          {lines.map((line, li) => (
            <span className="line" key={li} aria-hidden="true">
              {line.text.split("").map((ch, ci) => (
                <motion.span
                  key={ci}
                  className={`char ${ci >= line.accentFrom ? "accent" : ""}`}
                  initial={{ opacity: 0, y: "0.5em", rotate: 8 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 + li * 0.15 + ci * 0.025, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: "-0.08em", transition: { duration: 0.15 } }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.div className="hero__copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}>
          <p>CEO & Co-founder of Xenon Industries · Erasmus+ Scholar · Award-winning Innovator building desk gadgets and sustainable tech from Bangladesh to the world.</p>
          <div className="hero__cta">
            <motion.a href="#contact" className="btn btn--orange" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Get in Touch <ArrowUpRight size={18} />
            </motion.a>
            <motion.a href="#about" className="btn btn--ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Learn More
            </motion.a>
          </div>
          <div className="hero__meta">
            <span className="chip"><i />Open to collaborations &amp; investors</span>
          </div>
        </motion.div>
        </div>

        <motion.div
          className="hero__stage"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__stage-clip">
            <motion.div className="hero__ring" animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} />
            <motion.div className="hero__ring hero__ring--2" animate={{ rotate: -360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }} />
            <motion.div className="hero__glow" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
            <img className="hero__photo" src={heroPhoto} alt="Md Tasnimul Hasan Taohid" width={840} height={900} />
          </div>

          <motion.div className="hero__piko" initial={{ opacity: 0, scale: 0, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 1.1, stiffness: 160 }}>
            <PikoFace messages={["hi there!", "XENON CEO", "MADE IN BD", "SAY HI >"]} />
          </motion.div>

          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", delay: 1.25, stiffness: 200 }}
            whileHover={{ rotate: -4, scale: 1.06 }}
          >
            <small>BD TO ES</small>🇧🇩 → 🇪🇸
          </motion.div>
        </motion.div>
      </div>
    </div>

    <motion.a
      href="#about"
      className="hero__scroll"
      aria-label="Scroll to About"
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      whileHover={{ scale: 1.15 }}
    >
      <ArrowDown size={18} />
    </motion.a>
  </section>
);

export default HeroSection;

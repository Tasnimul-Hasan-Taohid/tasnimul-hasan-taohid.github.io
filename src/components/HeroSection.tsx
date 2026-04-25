import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profilePhoto from "@/assets/tasnimul-hero.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center section-padding pt-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-primary font-medium text-sm tracking-widest uppercase mb-4"
          >
            Founder · Innovator · Builder
          </motion.p>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block"
            >
              MD Tasnimul
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="inline-block"
            >
              Hasan <span className="text-gradient">Taohid</span>
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-muted-foreground text-base max-w-md leading-relaxed mb-8"
          >
            Founder of Bortoni · Erasmus+ Scholar · Award-winning Innovator building sustainable solutions from Bangladesh to the world.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: "0 12px 30px rgba(255, 107, 53, 0.25)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-[10px] text-sm font-medium transition-all"
            >
              Get in Touch
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, backgroundColor: "hsl(30 15% 95%)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-primary/30 text-foreground px-6 py-3 rounded-[10px] text-sm font-medium transition-all hover:border-primary/60"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative"
          >
            {/* Decorative elements behind photo */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 md:inset-6 rounded-full border-2 border-dashed border-primary/20"
            />
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 md:-inset-1 rounded-full border border-dashed border-primary/10"
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-4 md:inset-2 rounded-full bg-primary/10 blur-2xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.6, stiffness: 150 }}
              className="absolute -top-3 -left-3 w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary/30 blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.9, stiffness: 150 }}
              className="absolute -bottom-2 -left-5 w-4 h-4 md:w-6 md:h-6 rounded-full bg-accent/40 blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.7, stiffness: 150 }}
              className="absolute top-1/4 -right-6 w-5 h-5 md:w-7 md:h-7 rounded-full bg-primary/25 blur-sm"
            />

            {/* Photo clipped in circle frame */}
            <div className="relative w-[22rem] h-[22rem] md:w-[32rem] md:h-[32rem] rounded-full overflow-hidden flex items-center justify-center">
              <img
                src={profilePhoto}
                alt="MD Tasnimul Hasan Taohid"
                className="w-full h-[130%] object-cover object-top drop-shadow-2xl relative z-10"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.8, stiffness: 200 }}
              className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-heading font-semibold shadow-md z-20"
            >
              🇧🇩 → 🇪🇸
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        whileHover={{ scale: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
};

export default HeroSection;

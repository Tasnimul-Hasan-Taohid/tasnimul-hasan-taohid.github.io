import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Bot, Leaf } from "lucide-react";
import felightImg from "@/assets/felight.jpg";

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Projects</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            Things I'm <span className="text-gradient">building</span>.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-14" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Bortoni */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(0,0,0,0.08)" }}
            className="glass-card p-8 group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
              >
                <Leaf className="text-primary" size={24} />
              </motion.div>
              <div>
                <h3 className="font-heading text-xl font-bold text-foreground">Bortoni</h3>
                <p className="text-xs text-muted-foreground">Sustainable Innovation Startup</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              A startup pioneering tech-driven sustainable solutions. From agritech innovations to environmental impact products building scalable ventures for create lasting change in Bangladesh and beyond.
            </p>
            <div className="aspect-video rounded-xl overflow-hidden mb-4 border border-border">
              <img
                src={felightImg}
                alt="Felight - Bortoni sustainable innovation product"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <motion.a
              href="https://bortonibd.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 text-primary text-sm hover:underline"
            >
              Visit bortonibd.com <ExternalLink size={14} />
            </motion.a>
          </motion.div>

          {/* Pikobot */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(0,0,0,0.08)" }}
            className="glass-card p-8 group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: -12, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
              >
                <Bot className="text-primary" size={24} />
              </motion.div>
              <div>
                <h3 className="font-heading text-xl font-bold text-foreground">Pikobot</h3>
                <p className="text-xs text-muted-foreground">Desk Companion Robot</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              A charming desk companion robot built on ESP32-C3. Features 50+ facial expressions, a Pomodoro timer, weather station, and interactive personality all packed into a tiny form factor.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {["ESP32-C3", "IoT", "Robotics", "3D Printing"].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.1 }}
                  className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="aspect-video rounded-xl overflow-hidden mb-4 border border-border">
              <iframe
                src="https://www.youtube.com/embed/6ndrZoAlMeg"
                title="Pikobot Promo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            <motion.a
              href="https://youtu.be/6ndrZoAlMeg"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 text-primary text-sm hover:underline"
            >
              Watch on YouTube <ExternalLink size={14} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

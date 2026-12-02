import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Leaf } from "lucide-react";
import felightImg from "@/assets/felight.jpg";
import Reveal from "./Reveal";

const card = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

// little line drawings of what's coming next at Xenon (same art as xenonin.com)
const lab = [
  {
    name: "TofuBot", href: "https://xenonin.com/tofubot/", c: "var(--frost)",
    art: (
      <svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#1C1A17" strokeWidth="5" strokeLinejoin="round">
        <rect x="46" y="36" width="108" height="104" rx="20" fill="#FFFFFF" />
        <rect x="62" y="52" width="76" height="62" rx="9" fill="#0A0A0A" stroke="none" />
        <path d="M68 140h64l10 26H58z" fill="#FFFFFF" /></g>
        <rect x="80" y="70" width="13" height="22" rx="5" fill="#EAF3FF" /><rect x="107" y="70" width="13" height="22" rx="5" fill="#EAF3FF" />
      </svg>
    ),
  },
  {
    name: "Zen Lamp", href: "https://xenonin.com/zen-lamp/", c: "var(--sage)",
    art: (
      <svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#1C1A17" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="100" cy="112" rx="46" ry="10" fill="#FFF3C9" stroke="none" opacity=".7" />
        <path d="M72 40h56l22 58H50z" fill="#F7F6F3" />
        <path d="M100 98v62" fill="none" /><rect x="68" y="160" width="64" height="12" rx="6" fill="#F7F6F3" /></g>
      </svg>
    ),
  },
  {
    name: "Clock", href: "https://xenonin.com/clock/", c: "var(--sky)", fg: "var(--pla)",
    art: (
      <svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#F7F6F3" strokeWidth="5" strokeLinejoin="round">
        <rect x="26" y="62" width="148" height="78" rx="18" fill="#1C1A17" /><path d="M60 140l-8 20M140 140l8 20" strokeLinecap="round" /></g>
        <text x="100" y="114" textAnchor="middle" fontFamily="Silkscreen, monospace" fontSize="34" fill="#EAF3FF">--:--</text>
      </svg>
    ),
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section" aria-labelledby="projectsTitle">
    <div className="wrap">
      <Reveal className="section__head">
        <div>
          <p className="kicker">PROJECTS</p>
          <h2 className="display h2" id="projectsTitle">things i'm <span className="accent">building.</span></h2>
        </div>
        <p className="lede">Hardware, sustainability and the businesses around them. Made in Bangladesh, built for everywhere.</p>
      </Reveal>

      <div className="projects">
        {/* PikoBot */}
        <motion.article className="project" style={{ ["--c" as string]: "var(--orange)" }} {...card} transition={{ duration: 0.6, delay: 0.05 }}>
          <div className="project__media">
            <iframe
              src="https://www.youtube.com/embed/6ndrZoAlMeg"
              title="Pikobot Promo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="project__body">
            <div className="project__head">
              <motion.div className="project__icon" whileHover={{ rotate: -12, scale: 1.12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Bot size={26} />
              </motion.div>
              <div>
                <h3 className="h3">Pikobot</h3>
                <small>Desk Companion Robot · Xenon Industries</small>
              </div>
            </div>
            <p>A charming desk companion robot built on ESP32-C3. Features 50+ facial expressions, a Pomodoro timer, weather station, and interactive personality all packed into a tiny form factor.</p>
            <div className="tags">
              {["ESP32-C3", "IoT", "Robotics", "3D Printing"].map((t) => (
                <motion.span className="tag" key={t} whileHover={{ scale: 1.1 }}>{t}</motion.span>
              ))}
            </div>
            <div className="project__links">
              <a className="link-arrow" href="https://youtu.be/6ndrZoAlMeg" target="_blank" rel="noopener noreferrer">Watch on YouTube <ArrowUpRight size={16} /></a>
              <a className="link-arrow" href="https://xenonin.com/pikobot/" target="_blank" rel="noopener noreferrer">Get one at xenonin.com <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </motion.article>
        {/* Bortoni */}
        <motion.article className="project" style={{ ["--c" as string]: "var(--sage)" }} {...card} transition={{ duration: 0.6, delay: 0.15 }}>
          <div className="project__media">
            <img src={felightImg} alt="Felight - Bortoni sustainable innovation product" loading="lazy" />
          </div>
          <div className="project__body">
            <div className="project__head">
              <motion.div className="project__icon" whileHover={{ rotate: 12, scale: 1.12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Leaf size={26} />
              </motion.div>
              <div>
                <h3 className="h3">Bortoni</h3>
                <small>My previous startup · 2023 – 2025</small>
              </div>
            </div>
            <p>The sustainable innovation startup I founded and led from 2023 to 2025: tech-driven solutions from agritech innovations to environmental impact products, built to create lasting change in Bangladesh and beyond.</p>
            <div className="tags">
              {["Agritech", "Sustainability", "Felight"].map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <div className="project__links">
              <a className="link-arrow" href="https://bortonibd.com" target="_blank" rel="noopener noreferrer">Visit bortonibd.com <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </motion.article>

      </div>

      <div className="lab">
        <Reveal className="lab__intro">
          <h3 className="h3">next from the lab.</h3>
          <p>New desk gadgets from Xenon Industries, being built at the DIU FabLab.</p>
          <a className="link-arrow" href="https://xenonin.com" target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>xenonin.com <ArrowUpRight size={16} /></a>
        </Reveal>
        {lab.map((p, i) => (
          <motion.a
            key={p.name}
            className="lab__item"
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ["--c" as string]: p.c, ["--fg" as string]: p.fg ?? "var(--ink)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
          >
            <div className="lab__art">{p.art}</div>
            <div className="lab__meta">
              <span className="lab__name">{p.name}</span>
              <span className="pill">Soon</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Newspaper, X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

import jrcHackathon from "@/assets/gallery/jrc-hackathon.jpg";
import ruscScience from "@/assets/gallery/rusc-science-fiesta.jpg";
import energyInnovation from "@/assets/gallery/energy-innovation.jpg";
import simcubatorGrant from "@/assets/gallery/simcubator-grant.jpg";
import hultPrize from "@/assets/gallery/hult-prize.jpg";
import certificateCeremony from "@/assets/gallery/certificate-ceremony.jpg";
import bizFiesta from "@/assets/gallery/biz-fiesta.jpg";
import startupShowcase from "@/assets/gallery/startup-showcase.jpg";
import simcubatorCheque from "@/assets/gallery/simcubator-cheque.jpg";
import ewcFinalist from "@/assets/gallery/ewc-finalist.jpg";
import startupWorldCup from "@/assets/gallery/startup-world-cup.jpg";
import inspiringHeroes from "@/assets/gallery/inspiring-heroes.jpg";
import uihBortoni from "@/assets/gallery/uih-bortoni.jpg";
import unepAward from "@/assets/gallery/unep-environmental-award.jpg";
import erasmusScholarship from "@/assets/gallery/erasmus-scholarship.jpeg";
import babsonChampion from "@/assets/gallery/babson-champion.jpg";

const outlets: { name: string; desc: string; link?: string }[] = [
  { name: "Prothom Alo", desc: "Featured as Inspiring 10 Gold Medalist in agritech innovation", link: "https://inspiring10.com/winner/tasnimul-hasan-taohid#winner-profile" },
  { name: "The Daily Star", desc: "Coverage of entrepreneurial ventures and startup achievements" },
  { name: "RisingBD", desc: "Profile on innovation journey and national competition wins" },
  { name: "BCSIR", desc: "Featured at National Science and Industrial-Technology Fair" },
];

const gallery = [
  { src: unepAward, caption: "UNEP Environmental Impact Award · $2,000 Grant" },
  { src: inspiringHeroes, caption: "Prothom Alo Inspiring Heroes · Gold Medal Ceremony" },
  { src: hultPrize, caption: "Hult Prize Champion · Daffodil International University" },
  { src: erasmusScholarship, caption: "Erasmus+ Semester Exchange Scholarship · UCAM, Spain (Spring 2026)" },
  { src: babsonChampion, caption: "Champion · Babson Collaborative Global Student Challenge (Bangladesh Round)" },
  { src: startupWorldCup, caption: "Startup World Cup Bangladesh · Top 6 Nationally" },
  { src: ewcFinalist, caption: "Entrepreneurship World Cup 2024 · National Finalist" },
  { src: energyInnovation, caption: "Energy Innovation Challenge · Best IdeaBuzz Winner" },
  { src: simcubatorCheque, caption: "SIMcubator Bangladesh · $4,000 Grant for Bortoni" },
  { src: uihBortoni, caption: "University Innovation Hub · 40,000 BDT Grant for Bortoni" },
  { src: startupShowcase, caption: "Startup Showcase · Bortoni" },
  { src: ruscScience, caption: "7th RUSC National Science Fiesta · Champion" },
  { src: jrcHackathon, caption: "JRC Board Hackathon 2023 · 2nd Runner Up" },
  { src: bizFiesta, caption: "Biz Fiesta 3.0 · 2nd Runner Up" },
  { src: simcubatorGrant, caption: "Filmpreneur · 1st Runner Up" },
  { src: certificateCeremony, caption: "Champion DoR Poster Presentation" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
};

const MediaSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigateLightbox = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + gallery.length) % gallery.length);
  };

  return (
    <section id="media" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Media & Press</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            In the <span className="text-gradient">spotlight</span>.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-14" />
        </motion.div>

        {/* Press outlets */}
        <div className="grid sm:grid-cols-2 gap-4 mb-16">
          {outlets.map((outlet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              className="glass-card p-6 flex gap-4 items-start transition-all duration-300 cursor-default"
            >
              <motion.div whileHover={{ rotate: 12, scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <Newspaper className="text-primary shrink-0 mt-1" size={20} />
              </motion.div>
              <div>
                <h3 className="font-heading font-semibold mb-1 text-foreground">{outlet.name}</h3>
                <p className="text-sm text-muted-foreground">{outlet.desc}</p>
                {outlet.link && (
                  <motion.a
                    href={outlet.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    className="inline-flex items-center gap-1 text-primary text-xs mt-2 hover:underline"
                  >
                    View profile <ExternalLink size={12} />
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold mb-8 text-foreground">
            Featured <span className="text-gradient">documentary</span>
          </h3>
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="max-w-3xl mx-auto"
          >
            <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/X_0LDnvVYkw"
                title="Prothom Alo · Inspiring 10 Documentary"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-muted-foreground text-center mt-3">Prothom Alo · Inspiring 10 Documentary</p>
          </motion.div>
        </motion.div>

        {/* Photo gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl font-bold mb-8 text-foreground">
            Award <span className="text-gradient">gallery</span>
          </h3>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {gallery.map((img, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer group"
              onClick={() => setLightbox(i)}
            >
              <div className="rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 flex flex-col h-full bg-card">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 flex-1 flex items-start">
                  <p className="text-xs text-muted-foreground line-clamp-2">{img.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.button
              onClick={() => setLightbox(null)}
              whileHover={{ scale: 1.2, rotate: 90 }}
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            >
              <X size={28} />
            </motion.button>

            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute left-4 md:left-8 text-foreground hover:text-primary transition-colors"
            >
              <ChevronLeft size={36} />
            </motion.button>

            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={gallery[lightbox].src}
              alt={gallery[lightbox].caption}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-4 md:right-8 text-foreground hover:text-primary transition-colors"
            >
              <ChevronRight size={36} />
            </motion.button>

            <p className="absolute bottom-8 text-sm text-muted-foreground text-center max-w-md">
              {gallery[lightbox].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MediaSection;

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Newspaper, X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { gallery, outlets } from "@/data/content";

const pad = (n: number) => String(n).padStart(2, "0");

const MediaSection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const go = useCallback(
    (dir: number) => setLightbox((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [],
  );

  // keyboard: ← → to browse, Esc to close; lock page scroll while open
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [lightbox, go]);

  return (
    <section id="media" className="section on-ink" aria-labelledby="mediaTitle">
      <div className="wrap">
        <Reveal className="section__head">
          <div>
            <p className="kicker">MEDIA &amp; PRESS</p>
            <h2 className="display h2" id="mediaTitle">in the <span className="accent">spotlight.</span></h2>
          </div>
        </Reveal>

        {/* Press outlets */}
        <div className="press">
          {outlets.map((o, i) => {
            const inner = (
              <>
                <motion.span className="press__icon" whileHover={{ rotate: 12, scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Newspaper size={22} />
                </motion.span>
                <span className="press__name">{o.name}</span>
                <p>{o.desc}</p>
                {o.link && <span className="press__go">View profile <ArrowUpRight size={14} /></span>}
              </>
            );
            const anim = {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-60px" },
              transition: { duration: 0.5, delay: i * 0.08 },
            };
            return o.link ? (
              <motion.a key={o.name} className="press__card" href={o.link} target="_blank" rel="noopener noreferrer" {...anim}>{inner}</motion.a>
            ) : (
              <motion.div key={o.name} className="press__card" {...anim}>{inner}</motion.div>
            );
          })}
        </div>

        {/* Featured documentary */}
        <div className="doc">
          <Reveal>
            <p className="kicker">NOW PLAYING</p>
            <h3 className="display h2" style={{ fontSize: "clamp(36px, 4.6vw, 64px)" }}>featured documentary</h3>
            <p className="lede" style={{ marginTop: 18 }}>Prothom Alo · Inspiring 10 Documentary</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="video-frame">
              <iframe
                src="https://www.youtube.com/embed/X_0LDnvVYkw"
                title="Prothom Alo · Inspiring 10 Documentary"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        {/* Award gallery */}
        <Reveal className="section__head gallery-head">
          <h3 className="display h2" style={{ fontSize: "clamp(36px, 4.6vw, 64px)" }}>award <span className="accent">gallery.</span></h3>
          <p className="lede">Tap any photo to see it big. Use your arrow keys to flip through.</p>
        </Reveal>

        <div className="gallery">
          {gallery.map((img, i) => (
            <motion.button
              key={img.caption}
              className="shot"
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              aria-label={`Open photo: ${img.caption}`}
            >
              <img src={img.src} alt={img.caption} loading="lazy" />
              <span className="shot__n">{pad(i + 1)}</span>
              <figcaption>{img.caption}</figcaption>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={gallery[lightbox].caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <div className="lightbox__bar">
              <span className="lightbox__count">{pad(lightbox + 1)} / {pad(gallery.length)}</span>
              <motion.button className="icon-btn" onClick={() => setLightbox(null)} whileHover={{ rotate: 90 }} aria-label="Close">
                <X size={24} />
              </motion.button>
            </div>

            <div className="lightbox__stage">
              <motion.button className="icon-btn" onClick={(e) => { e.stopPropagation(); go(-1); }} whileHover={{ x: -4 }} aria-label="Previous photo">
                <ChevronLeft size={28} />
              </motion.button>
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightbox}
                  className="lightbox__img"
                  src={gallery[lightbox].src}
                  alt={gallery[lightbox].caption}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
                />
              </AnimatePresence>
              <motion.button className="icon-btn" onClick={(e) => { e.stopPropagation(); go(1); }} whileHover={{ x: 4 }} aria-label="Next photo">
                <ChevronRight size={28} />
              </motion.button>
            </div>

            <div onClick={(e) => e.stopPropagation()}>
              <p className="lightbox__caption">{gallery[lightbox].caption}</p>
              <div className="lightbox__nav-mobile">
                <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={24} /></button>
                <button className="icon-btn" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={24} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MediaSection;

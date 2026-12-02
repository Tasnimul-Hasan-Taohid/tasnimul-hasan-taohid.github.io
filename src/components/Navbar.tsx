import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { navLinks } from "@/data/content";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  // turn the bar light once we scroll past the dark hero
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top");
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 40;
      setScrolled(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section you're reading
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const light = scrolled || open;

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <motion.header
        className={`nav ${light ? "is-scrolled" : ""}`}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="wrap nav__inner">
          <motion.a href="#top" className="nav__logo" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} aria-label="Tasnimul Hasan Taohid, back to top">
            taohid<span>.</span>
          </motion.a>

          <ul className="nav__links">
            {navLinks.map((l, i) => (
              <motion.li key={l.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
                <a href={l.href} className={active === l.href ? "is-active" : ""}>{l.label}</a>
              </motion.li>
            ))}
          </ul>

          <a className="btn btn--ink nav__cta" href="#contact">Say hi</a>

          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobileMenu">
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobileMenu"
              className="nav__mobile"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul>
                {navLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                    <a href={l.href} onClick={() => setOpen(false)}>
                      {l.label}
                      <small>0{i + 1}</small>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;

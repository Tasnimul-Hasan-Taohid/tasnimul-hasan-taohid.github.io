import { motion } from "framer-motion";
import { EMAIL, navLinks, socials } from "@/data/content";

const word = "taohid.";

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="nav__logo">taohid<span>.</span></span>
          <p>CEO & Co-founder of Xenon Industries · Erasmus+ Scholar · Award-winning Innovator building desk gadgets and sustainable tech from Bangladesh to the world.</p>
        </div>
        <div>
          <h3>On this page</h3>
          <ul>
            {navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h3>Elsewhere</h3>
          <ul>
            {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href="https://bortonibd.com" target="_blank" rel="noopener noreferrer">bortonibd.com</a></li>
            <li><a href="https://xenonin.com" target="_blank" rel="noopener noreferrer">xenonin.com</a></li>
          </ul>
        </div>
      </div>

      {/* big wordmark: letters hop when you hover them */}
      <div className="display footer__big" aria-hidden="true">
        {word.split("").map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: "40%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: "-12%", color: "#F7F6F3", transition: { type: "spring", stiffness: 500, damping: 12 } }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <div className="footer__legal">
        <span>© {new Date().getFullYear()} Md Tasnimul Hasan Taohid. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;

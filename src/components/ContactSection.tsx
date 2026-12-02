import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, Send, Instagram, Github, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { EMAIL, socials } from "@/data/content";

const icons = { LinkedIn: Linkedin, Instagram, GitHub: Github } as const;

/** Live time in Bangladesh, shown on a little OLED "screen". */
const DhakaClock = () => {
  const fmt = () => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    return [parts.find((p) => p.type === "hour")?.value ?? "--", parts.find((p) => p.type === "minute")?.value ?? "--"];
  };
  const [[h, m], setT] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 10_000);
    return () => clearInterval(id);
  }, []);
  return <div className="clock" aria-label={`${h}:${m} in Bangladesh`}>{h}<span>:</span>{m}</div>;
};

const card = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay: 0.05 + i * 0.07 },
});

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section" aria-labelledby="contactTitle">
      <div className="wrap">
        <Reveal className="section__head">
          <div>
            <p className="kicker">CONTACT</p>
            <h2 className="display h2" id="contactTitle">let's <span className="accent">connect.</span></h2>
          </div>
          <p className="lede">Interested in collaborating, investing, or just saying hi? I'd love to hear from you.</p>
        </Reveal>

        <div className="contact">
          <div className="contact-grid">
            <motion.a className="contact-card contact-card--main" href={`mailto:${EMAIL}`} {...card(0)} whileHover={{ y: -3 }}>
              <div className="contact-card__top">
                <span className="contact-card__label">Email</span>
                <motion.span whileHover={{ rotate: 12 }}><Mail size={26} /></motion.span>
              </div>
              <span className="contact-card__value">{EMAIL}</span>
            </motion.a>

            {socials.map((s, i) => {
              const Icon = icons[s.label as keyof typeof icons];
              return (
                <motion.a key={s.label} className="contact-card" href={s.href} target="_blank" rel="noopener noreferrer" {...card(i + 1)}>
                  <div className="contact-card__top">
                    <span className="contact-card__label">{s.label}</span>
                    <motion.span whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}><Icon size={22} /></motion.span>
                  </div>
                  <span className="contact-card__value">{s.value}</span>
                </motion.a>
              );
            })}

            <motion.div className="contact-card clock-card" {...card(4)}>
              <div className="contact-card__top">
                <span className="contact-card__label">Right now in Bangladesh</span>
              </div>
              <DhakaClock />
            </motion.div>
          </div>

          <motion.form className="form" onSubmit={handleSubmit} {...card(2)}>
            <h3 className="h3">drop a message <ArrowUpRight size={22} style={{ display: "inline", verticalAlign: "-2px", color: "var(--orange)" }} /></h3>
            <label>
              Your name
              <input type="text" placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Your email
              <input type="email" placeholder="Your email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Your message
              <textarea placeholder="Your message" rows={6} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <motion.button type="submit" className="btn btn--orange" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Send Message <Send size={16} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

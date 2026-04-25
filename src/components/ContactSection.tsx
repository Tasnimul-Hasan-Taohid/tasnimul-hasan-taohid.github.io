import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Linkedin, Mail, Send, Instagram, Github } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:tasnimul.bortoni@gmail.com?subject=Message from ${form.name}&body=${form.message}%0A%0AFrom: ${form.email}`;
  };

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Contact</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2 text-foreground">
            Let's <span className="text-gradient">connect</span>.
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mb-6" />
          <p className="text-muted-foreground text-lg mb-12 max-w-lg">
            Interested in collaborating, investing, or just saying hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 space-y-4"
          >
            <motion.a
              href="https://linkedin.com/in/tasnimul-hasan-taohid"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-5 flex items-center gap-4 transition-all duration-300 block"
            >
              <motion.div whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Linkedin className="text-primary" size={24} />
              </motion.div>
              <div>
                <p className="font-heading font-semibold text-sm text-foreground">LinkedIn</p>
                <p className="text-xs text-muted-foreground">linkedin.com/in/tasnimul-hasan-taohid</p>
              </div>
            </motion.a>

            <motion.a
              href="mailto:tasnimul.bortoni@gmail.com"
              whileHover={{ x: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-5 flex items-center gap-4 transition-all duration-300 block"
            >
              <motion.div whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Mail className="text-primary" size={24} />
              </motion.div>
              <div>
                <p className="font-heading font-semibold text-sm text-foreground">Email</p>
                <p className="text-xs text-muted-foreground">tasnimul.bortoni@gmail.com</p>
              </div>
            </motion.a>

            <motion.a
              href="https://www.instagram.com/tasnimul_x"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-5 flex items-center gap-4 transition-all duration-300 block"
            >
              <motion.div whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Instagram className="text-primary" size={24} />
              </motion.div>
              <div>
                <p className="font-heading font-semibold text-sm text-foreground">Instagram</p>
                <p className="text-xs text-muted-foreground">@tasnimul_x</p>
              </div>
            </motion.a>

            <motion.a
              href="https://github.com/Tasnimul-Hasan-Taohid"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-5 flex items-center gap-4 transition-all duration-300 block"
            >
              <motion.div whileHover={{ rotate: 12 }} transition={{ type: "spring", stiffness: 300 }}>
                <Github className="text-primary" size={24} />
              </motion.div>
              <div>
                <p className="font-heading font-semibold text-sm text-foreground">GitHub</p>
                <p className="text-xs text-muted-foreground">github.com/Tasnimul-Hasan-Taohid</p>
              </div>
            </motion.a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 glass-card p-6 md:p-8 space-y-4"
          >
            {[
              { type: "text", placeholder: "Your name", key: "name" as const },
              { type: "email", placeholder: "Your email", key: "email" as const },
            ].map((field) => (
              <motion.input
                key={field.key}
                type={field.type}
                placeholder={field.placeholder}
                required
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                whileFocus={{ borderColor: "hsl(18 100% 60% / 0.5)", scale: 1.01 }}
                className="w-full bg-background border border-border rounded-[10px] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            ))}
            <motion.textarea
              placeholder="Your message"
              rows={6}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              whileFocus={{ borderColor: "hsl(18 100% 60% / 0.5)", scale: 1.01 }}
              className="w-full bg-background border border-border rounded-[10px] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none transition-all"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 12px 30px rgba(255, 107, 53, 0.25)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-[10px] text-sm font-medium transition-all w-full sm:w-auto justify-center"
            >
              Send Message <Send size={14} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

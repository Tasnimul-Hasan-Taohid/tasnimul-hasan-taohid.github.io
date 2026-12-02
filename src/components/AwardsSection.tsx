import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Reveal from "./Reveal";
import { awards } from "@/data/content";

const AwardsSection = () => (
  <section id="awards" className="section on-orange" aria-labelledby="awardsTitle">
    <div className="wrap">
      <Reveal className="section__head">
        <div>
          <p className="kicker">AWARDS &amp; RECOGNITION</p>
          <h2 className="display h2" id="awardsTitle">proven on the world stage.</h2>
        </div>
      </Reveal>

      <ol className="awards">
        {awards.map((a, i) => (
          <motion.li
            key={a.title}
            className="award"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.06, ease: "easeOut" }}
          >
            <span className="award__name">
              <motion.span className="award__icon" whileHover={{ rotate: 15, scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <a.icon size={20} />
              </motion.span>
              <span className="award__title">{a.title}</span>
            </span>
            <span className="award__sub">{a.sub}</span>
          </motion.li>
        ))}
      </ol>

      <Reveal className="awards__more" delay={0.1}>
        <span className="big-pill">+ 35 more <em>national and international</em> achievements</span>
        <a href="#media" className="btn btn--ink">See the award gallery <ArrowDown size={18} /></a>
      </Reveal>
    </div>
  </section>
);

export default AwardsSection;

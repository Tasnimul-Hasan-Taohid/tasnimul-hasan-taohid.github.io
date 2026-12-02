import { awards } from "@/data/content";

const items = [...awards.map((a) => a.title), "Erasmus+ Scholar", "CEO & Co-founder, Xenon Industries"];

const Ticker = () => (
  <div className="ticker" aria-label="Highlights">
    <div className="ticker__track">
      {[...items, ...items].map((t, i) => (
        <span key={i} aria-hidden={i >= items.length}>{t}</span>
      ))}
    </div>
  </div>
);

export default Ticker;

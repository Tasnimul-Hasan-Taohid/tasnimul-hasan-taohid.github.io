// All the words on the site live here, so they are easy to edit in one place.
import { Trophy, Award, Globe, Zap, Leaf, Rocket, Cpu, type LucideIcon } from "lucide-react";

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

export const EMAIL = "tasnimul.bortoni@gmail.com";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#awards", label: "Awards" },
  { href: "#projects", label: "Projects" },
  { href: "#media", label: "Media" },
  { href: "#contact", label: "Contact" },
];

export const socials = [
  { label: "LinkedIn", value: "linkedin.com/in/tasnimul-hasan-taohid", href: "https://linkedin.com/in/tasnimul-hasan-taohid" },
  { label: "Instagram", value: "@tasnimul_x", href: "https://www.instagram.com/tasnimul_x" },
  { label: "GitHub", value: "github.com/Tasnimul-Hasan-Taohid", href: "https://github.com/Tasnimul-Hasan-Taohid" },
];

export const stats: { value: number; prefix?: string; suffix: string; label: string }[] = [
  { value: 2, suffix: "", label: "startups built: Bortoni and Xenon Industries" },
  { value: 6, suffix: "", label: "people on the Xenon Industries team" },
  { value: 3, suffix: "", label: "new Xenon gadgets on the way" },
  { value: 18, suffix: "", label: "the age he started his startup journey" },
];

export type TimelineItem = { type: "work" | "edu"; title: string; org: string; period: string; desc: string };
export const timeline: TimelineItem[] = [
  { type: "work", title: "CEO & Co-founder", org: "Xenon Industries", period: "Now", desc: "Leading a desk-gadget startup at the DIU FabLab. Makers of PikoBot, winner at the Bangladesh ICT & Innovation Awards 2026, with TofuBot, Zen Lamp and a clock on the way." },
  { type: "work", title: "Founder & CEO", org: "Bortoni", period: "Jan 2024 – 2025", desc: "Pioneered sustainable innovation. Led product development, business strategy, and global competition entries." },
  { type: "work", title: "Energy Innovation Fellow", org: "PRAAN – Participatory Research & Action Network", period: "Jun – Oct 2024", desc: "Fellowship focused on energy innovation and sustainable solutions in Bangladesh." },
  { type: "work", title: "Chief Technology Officer", org: "Xenon Industries", period: "Feb – May 2024", desc: "Led technology strategy and product development for the team." },
  { type: "edu", title: "Erasmus+ Exchange", org: "UCAM, Murcia, Spain", period: "2025", desc: "International exchange program expanding global perspective and network." },
  { type: "edu", title: "Bachelor in Innovation & Entrepreneurship", org: "Daffodil International University", period: "2024 – 2027", desc: "GPA 3.82. Active in research, competitions, and entrepreneurial projects." },
  { type: "edu", title: "HSC in Science", org: "Shahid AHM Kamaruzzaman Govt College", period: "2022 – 2023", desc: "GPA 4.94" },
];

export type AwardItem = { icon: LucideIcon; title: string; sub: string };
export const awards: AwardItem[] = [
  { icon: Trophy, title: "Prothom Alo Inspiring 10", sub: "Gold Medalist · Agritech" },
  { icon: Leaf, title: "UNEP Environmental Impact Award", sub: "United Nations Environment Programme" },
  { icon: Cpu, title: "Bangladesh ICT & Innovation Award", sub: "Winner 2026 · PikoBot, Xenon Industries" },
  { icon: Award, title: "Hult Prize Champion", sub: "DIU 2025" },
  { icon: Globe, title: "Startup World Cup", sub: "6th in Bangladesh · Global Top 10" },
  { icon: Rocket, title: "EWC Top 250 Globally", sub: "Out of 23,000+ startups worldwide" },
  { icon: Zap, title: "SIMcubator Grant Winner", sub: "2025 · Boot-camp Winner" },
  { icon: Zap, title: "Energy Innovation Challenge", sub: "Champion · PRAAN" },
  { icon: Award, title: "Natecon Champion", sub: "Startup Catalyst · East West University" },
  { icon: Award, title: "BCSIR Science Fair", sub: "Second Runner-up · National Level" },
  { icon: Trophy, title: "Bangabandhu Creative Talent Hunt", sub: "Champion" },
];

export const outlets: { name: string; desc: string; link?: string }[] = [
  { name: "Prothom Alo", desc: "Featured as Inspiring 10 Gold Medalist in agritech innovation", link: "https://inspiring10.com/winner/tasnimul-hasan-taohid#winner-profile" },
  { name: "The Daily Star", desc: "Coverage of entrepreneurial ventures and startup achievements" },
  { name: "RisingBD", desc: "Profile on innovation journey and national competition wins" },
  { name: "BCSIR", desc: "Featured at National Science and Industrial-Technology Fair" },
];

export const gallery = [
  { src: unepAward, caption: "UNEP Environmental Impact Award" },
  { src: inspiringHeroes, caption: "Prothom Alo Inspiring Heroes · Gold Medal Ceremony" },
  { src: hultPrize, caption: "Hult Prize Champion · Daffodil International University" },
  { src: erasmusScholarship, caption: "Erasmus+ Semester Exchange Scholarship · UCAM, Spain (Spring 2026)" },
  { src: babsonChampion, caption: "Champion · Babson Collaborative Global Student Challenge (Bangladesh Round)" },
  { src: startupWorldCup, caption: "Startup World Cup Bangladesh · Top 6 Nationally" },
  { src: ewcFinalist, caption: "Entrepreneurship World Cup 2024 · National Finalist" },
  { src: energyInnovation, caption: "Energy Innovation Challenge · Best IdeaBuzz Winner" },
  { src: simcubatorCheque, caption: "SIMcubator Bangladesh · Grant for Bortoni" },
  { src: uihBortoni, caption: "University Innovation Hub · Grant for Bortoni" },
  { src: startupShowcase, caption: "Startup Showcase · Bortoni" },
  { src: ruscScience, caption: "7th RUSC National Science Fiesta · Champion" },
  { src: jrcHackathon, caption: "JRC Board Hackathon 2023 · 2nd Runner Up" },
  { src: bizFiesta, caption: "Biz Fiesta 3.0 · 2nd Runner Up" },
  { src: simcubatorGrant, caption: "Filmpreneur · 1st Runner Up" },
  { src: certificateCeremony, caption: "Champion DoR Poster Presentation" },
];

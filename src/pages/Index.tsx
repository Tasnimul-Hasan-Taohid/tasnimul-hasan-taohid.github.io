import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import AwardsSection from "@/components/AwardsSection";
import ProjectsSection from "@/components/ProjectsSection";
import MediaSection from "@/components/MediaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingOrbs from "@/components/FloatingOrbs";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground relative">
    <FloatingOrbs />
    <div className="relative z-10">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <AwardsSection />
      <ProjectsSection />
      <MediaSection />
      <ContactSection />
      <Footer />
    </div>
  </div>
);

export default Index;

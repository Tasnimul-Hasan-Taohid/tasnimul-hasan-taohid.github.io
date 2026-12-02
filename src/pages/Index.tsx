import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Ticker from "@/components/Ticker";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import AwardsSection from "@/components/AwardsSection";
import ProjectsSection from "@/components/ProjectsSection";
import MediaSection from "@/components/MediaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <a className="skip" href="#about">Skip to content</a>
    <Navbar />
    <main>
      <HeroSection />
      <Ticker />
      <AboutSection />
      <ExperienceSection />
      <AwardsSection />
      <ProjectsSection />
      <MediaSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Index;

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#002B3A] text-[#F5F7FA] selection:bg-[#42C8E5] selection:text-[#031E2C] overflow-x-hidden">
      {/* Ambient background ocean aura */}
      <div className="fixed inset-0 ocean-ambient-glow pointer-events-none -z-20" />
      <div className="fixed inset-0 ocean-grid-pattern opacity-30 pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

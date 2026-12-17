import HeroSection from "@/components/HeroSection";
import SelectedWork from "@/components/SelectedWork";
import ToolkitSection from "@/components/ToolkitSection";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <SelectedWork />
      <ToolkitSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
};

export default Index;

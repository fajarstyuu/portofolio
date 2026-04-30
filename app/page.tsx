import CliBackground from "./components/CliBackground";
import HeroSection from "./components/HeroSection";
import PhilosophySection from "./components/PhilosophySection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import ContactFormSection from "./components/ContactFormSection";

export default function Home() {
  return (
    <>
      {/* Animated CLI background — fixed, behind all content */}
      <CliBackground />

      <main className="relative z-10">
        <HeroSection />
        <PhilosophySection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        {/* <ContactFormSection /> */}
      </main>
    </>
  );
}

import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import ScrollToTop from "./components/ScrollToTop";
import AmbientEffects from "./components/AmbientEffects";
import CommandPalette from "./components/CommandPalette";

import Hero from "./sections/Hero";
import AboutSkills from "./sections/AboutSkills";
import Projects from "./sections/Projects";
import ExperienceGitHub from "./sections/ExperienceGitHub";
import Contact from "./sections/Contact";

function AppContent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const open = () => setIsPaletteOpen(true);
    window.addEventListener("open-saad-command-palette", open);
    return () => window.removeEventListener("open-saad-command-palette", open);
  }, []);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070916] dark:text-white selection:bg-[#853BFF] selection:text-white transition-colors duration-300 overflow-x-hidden font-sans">
      
      {/* Scroll Laser Progress Bar + Desktop Cursor Aurora */}
      <AmbientEffects />

      {/* Atmospheric Deep Navy + Purple/Blue Glow Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-24 right-0 w-[680px] h-[520px] bg-[#853BFF]/10 dark:bg-[#853BFF]/18 blur-[160px] rounded-full" />
        <div className="absolute top-[25%] -left-24 w-[520px] h-[520px] bg-[#258BFF]/10 dark:bg-[#258BFF]/14 blur-[160px] rounded-full" />
        <div className="absolute bottom-[5%] right-[10%] w-[560px] h-[460px] bg-[#853BFF]/10 dark:bg-[#853BFF]/14 blur-[160px] rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenCommandPalette={() => setIsPaletteOpen(true)} />

        <main className="flex-grow">
          <Hero />
          <AboutSkills />
          <Projects onSelectProject={handleSelectProject} />
          <ExperienceGitHub />
          <Contact />
        </main>

        <Footer />
      </div>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectProject={handleSelectProject}
      />

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <ScrollToTop />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;

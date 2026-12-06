import React, { useCallback, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LenisProvider, useLenis } from './context/LenisContext';
import { CustomCursor } from './components/motion/CustomCursor';
import { Preloader } from './components/motion/Preloader';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { CollaborateSection } from './components/sections/CollaborateSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/projects/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import type { ProjectItem } from './types/portfolio';

const PortfolioContent: React.FC = () => {
  const { scrollTo } = useLenis();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState('Freelance Project');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleSelectCollabTrack = useCallback(
    (preset: string) => {
      setPreselectedType(preset);
      scrollTo('#contact', -72);
    },
    [scrollTo]
  );

  const handleInquireSimilar = useCallback(
    (projectTitle: string) => {
      setPreselectedType('Freelance Project');
      setPreselectedNote(
        `Hi Jatin! I saw "${projectTitle}" on your portfolio and would love to discuss building something similar.`
      );
      scrollTo('#contact', -72);
    },
    [scrollTo]
  );

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div aria-hidden="true" className="noise-overlay" />
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <HeroSection
          ready={preloaderDone}
          onOpenResume={() => setResumeOpen(true)}
        />
        <MarqueeSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <ApproachSection onSelectProject={setSelectedProject} />
        <CollaborateSection onSelectTrack={handleSelectCollabTrack} />
        <ContactSection
          preselectedType={preselectedType}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <LenisProvider>
        <PortfolioContent />
      </LenisProvider>
    </ThemeProvider>
  );
}

export default App;

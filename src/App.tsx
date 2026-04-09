import { useState } from 'react';
import { FloatingNav } from "./components/FloatingNav";
import { ContactDialog } from './components/sections/ContactDialog';
import { AboutDialog } from './components/sections/AboutDialog';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { EducationSection } from './components/sections/EducationSection';
import { CtaSection } from './components/sections/CtaSection';
import { Footer } from './components/sections/Footer';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background selection:bg-white selection:text-black">
      <FloatingNav onContactClick={() => setIsContactOpen(true)} />
      
      <ContactDialog isOpen={isContactOpen} onOpenChange={setIsContactOpen} />
      <AboutDialog isOpen={isAboutOpen} onOpenChange={setIsAboutOpen} />

      <main>
        <HeroSection onAboutClick={() => setIsAboutOpen(true)} />
        <ProjectsSection />
        <AchievementsSection />
        <SkillsSection />
        <EducationSection />
        <CtaSection onContactClick={() => setIsContactOpen(true)} />
      </main>

      <Footer />
    </div>
  );
}
